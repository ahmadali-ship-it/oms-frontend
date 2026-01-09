import * as React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ITEMS_PER_PAGE } from '../utils/constants';

export function useUrlParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const getParam = React.useCallback((key, defaultValue = '') => {
    return searchParams.get(key) || defaultValue;
  }, [searchParams]);

  const setParam = React.useCallback((key, value) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (value === '' || value === null || value === undefined) {
        newParams.delete(key);
      } else {
        newParams.set(key, value);
      }
      return newParams;
    });
  }, [setSearchParams]);

  const setMultipleParams = React.useCallback((params) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      Object.entries(params).forEach(([key, value]) => {
        if (value === '' || value === null || value === undefined) {
          newParams.delete(key);
        } else {
          newParams.set(key, value);
        }
      });
      return newParams;
    });
  }, [setSearchParams]);

  const clearParams = React.useCallback(() => {
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  // Convenience getters for common table params
  const page = parseInt(getParam('page', '1'), 10);
  const search = getParam('search', '');
  const sortField = getParam('sort', 'name');
  const sortOrder = getParam('order', 'asc');
  const department = getParam('department', '');
  const designation = getParam('designation', '');

  const setPage = React.useCallback((newPage) => {
    setParam('page', newPage.toString());
  }, [setParam]);

  const setSearch = React.useCallback((newSearch) => {
    setMultipleParams({ search: newSearch, page: '1' });
  }, [setMultipleParams]);

  const setSort = React.useCallback((field, order) => {
    setMultipleParams({ sort: field, order, page: '1' });
  }, [setMultipleParams]);

  const setDepartment = React.useCallback((dept) => {
    setMultipleParams({ department: dept, page: '1' });
  }, [setMultipleParams]);

  const setDesignation = React.useCallback((desig) => {
    setMultipleParams({ designation: desig, page: '1' });
  }, [setMultipleParams]);

  const resetFilters = React.useCallback(() => {
    clearParams();
  }, [clearParams]);

  return {
    getParam,
    setParam,
    setMultipleParams,
    clearParams,
    page,
    search,
    sortField,
    sortOrder,
    department,
    designation,
    setPage,
    setSearch,
    setSort,
    setDepartment,
    setDesignation,
    resetFilters,
    itemsPerPage: ITEMS_PER_PAGE,
  };
}
