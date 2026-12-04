import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchBootstrap } from '../services/cmsApi';

const DEFAULT_CONTEXT = {
  loaded: false,
  siteSettings: null,
  homeSettings: null,
  navigation: {},
  socialLinks: [],
  homeSections: [],
  categories: [],
  refreshConfig: async () => {},
  getHomeSection: () => null,
};

const SiteConfigContext = createContext(DEFAULT_CONTEXT);

export function SiteConfigProvider({ children }) {
  const [state, setState] = useState({
    loaded: false,
    siteSettings: null,
    homeSettings: null,
    navigation: {},
    socialLinks: [],
    homeSections: [],
    categories: [],
  });

  const refreshConfig = useCallback(async () => {
    try {
      const res = await fetchBootstrap();
      const d = res?.data || {};
      setState({
        loaded: true,
        siteSettings: d.siteSettings || null,
        homeSettings: d.homeSettings || null,
        navigation: d.navigation || {},
        socialLinks: Array.isArray(d.socialLinks) ? d.socialLinks : [],
        homeSections: Array.isArray(d.homeSections) ? d.homeSections : [],
        categories: Array.isArray(d.categories) ? d.categories : [],
      });
    } catch {
      setState((prev) => ({ ...prev, loaded: true }));
    }
  }, []);

  useEffect(() => {
    refreshConfig();
  }, [refreshConfig]);

  const getHomeSection = useCallback(
    (sectionKey) => state.homeSections.find((s) => s.sectionKey === sectionKey) || null,
    [state.homeSections],
  );

  return (
    <SiteConfigContext.Provider value={{ ...state, refreshConfig, getHomeSection }}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}
