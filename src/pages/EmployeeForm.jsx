import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import { DEPARTMENTS, DESIGNATIONS } from "../utils/constants";
import { LoadingSpinner, Avatar } from "../components/common";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { ArrowLeft, Upload, Loader2, Eye, EyeOff } from "lucide-react";
import { useToast } from "../hooks/use-toast";

const BASE_URL = "http://localhost:3000/admin/employee";
const PRESIGNED_URL_API = "http://localhost:3000/api/presigned-url";

export default function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef(null);

  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarKey, setAvatarKey] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    joiningDate: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  /* ================= FETCH EMPLOYEE ================= */
  useEffect(() => {
    if (!isEditing) return;

    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/${id}`);
        const data = res.data.data;

        setFormData({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          department: data.department || "",
          designation: data.designation || "",
          joiningDate: data.joiningDate?.split("T")[0] || "",
          password: "",
        });

        setAvatarPreview(data.avatar || null);
        setAvatarKey(data.avatar || null);
      } catch (err) {
        toast({
          title: "Error",
          description: "Failed to load employee data",
          variant: "destructive",
        });
        navigate("/employees");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id, isEditing, navigate, toast]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  /* ================= IMAGE UPLOAD ================= */
  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Max 5MB allowed",
        variant: "destructive",
      });
      return;
    }

    setAvatarPreview(URL.createObjectURL(file));

    try {
      // 1️⃣ get presigned url
      const { data } = await axios.get(PRESIGNED_URL_API, {
        params: {
          fileName: file.name,
          fileType: file.type,
        },
      });

      const { uploadUrl, key } = data;

      // 2️⃣ upload directly to S3
      await axios.put(uploadUrl, file, {
        headers: {
          "Content-Type": file.type,
        },
      });

      // 3️⃣ save key for DB
      setAvatarKey(key);
    } catch (err) {
      toast({
        title: "Upload failed",
        description: "Image upload failed",
        variant: "destructive",
      });
    }
  };

  /* ================= VALIDATION ================= */
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.department) newErrors.department = "Department is required";
    if (!formData.designation) newErrors.designation = "Designation is required";
    if (!formData.joiningDate)
      newErrors.joiningDate = "Joining date is required";

    if (!isEditing && !formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password && formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);

    try {
      const payload = {
        ...formData,
        avatar: avatarKey,
      };

      if (!payload.password) delete payload.password;

      if (isEditing) {
        await axios.put(`${BASE_URL}/${id}`, payload);
      } else {
        await axios.post(BASE_URL, payload);
      }

      toast({
        title: isEditing ? "Employee updated" : "Employee created",
        description: "Operation successful",
      });

      navigate("/employees");
    } catch (err) {
      toast({
        title: "Error",
        description: err.message || "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="animate-fade-up">
      {/* Back button */}
      <Button
        variant="ghost"
        onClick={() => navigate(-1)}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      {/* Page header */}
      <div className="page-header">
        <h1 className="page-title">
          {isEditing ? 'Edit Employee' : 'Add New Employee'}
        </h1>
        <p className="page-subtitle">
          {isEditing ? 'Update employee information including password' : 'Fill in the details to add a new employee'}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="form-section mb-6">
          {/* Avatar upload */}
          <div className="flex items-center gap-6 mb-6 pb-6 border-b border-border">
            <Avatar src={avatarPreview} name={formData.name || 'New'} size="xl" />
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Photo
              </Button>
              <p className="text-xs text-muted-foreground mt-2">
                JPG, PNG or GIF. Max 5MB.
              </p>
            </div>
          </div>

          {/* Form fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="John Doe"
                className={errors.name ? 'border-destructive' : ''}
              />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="john@company.com"
                className={errors.email ? 'border-destructive' : ''}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+1 234 567 890"
                className={errors.phone ? 'border-destructive' : ''}
              />
              {errors.phone && (
                <p className="text-xs text-destructive">{errors.phone}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="joiningDate">Joining Date *</Label>
              <Input
                id="joiningDate"
                type="date"
                value={formData.joiningDate}
                onChange={(e) => handleChange('joiningDate', e.target.value)}
                className={errors.joiningDate ? 'border-destructive' : ''}
              />
              {errors.joiningDate && (
                <p className="text-xs text-destructive">{errors.joiningDate}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Department *</Label>
              <Select
                value={formData.department}
                onValueChange={(value) => handleChange('department', value)}
              >
                <SelectTrigger className={errors.department ? 'border-destructive' : ''}>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {DEPARTMENTS.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.department && (
                <p className="text-xs text-destructive">{errors.department}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Designation *</Label>
              <Select
                value={formData.designation}
                onValueChange={(value) => handleChange('designation', value)}
              >
                <SelectTrigger className={errors.designation ? 'border-destructive' : ''}>
                  <SelectValue placeholder="Select designation" />
                </SelectTrigger>
                <SelectContent>
                  {DESIGNATIONS.map((desig) => (
                    <SelectItem key={desig} value={desig}>
                      {desig}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.designation && (
                <p className="text-xs text-destructive">{errors.designation}</p>
              )}
            </div>
          </div>
        </div>

        {/* Password Section */}
        <div className="form-section mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            {isEditing ? 'Change Password' : 'Set Password'}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            {isEditing 
              ? 'Leave blank to keep the current password, or enter a new password to change it.'
              : 'Set the initial password for this employee.'}
          </p>
          <div className="max-w-md">
            <div className="space-y-2">
              <Label htmlFor="password">
                Password {!isEditing && '*'}
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder={isEditing ? 'Enter new password (optional)' : 'Enter password'}
                  className={errors.password ? 'border-destructive pr-10' : 'pr-10'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password}</p>
              )}
            </div>
          </div>
        </div>

        {/* Submit buttons */}
        <div className="flex items-center gap-4">
          <Button type="submit" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {isEditing ? 'Saving...' : 'Creating...'}
              </>
            ) : (
              isEditing ? 'Save Changes' : 'Create Employee'
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            disabled={saving}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}