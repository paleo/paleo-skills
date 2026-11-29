// Configuration Types
// These types describe the structure of config.json

export type JtConfiguration = JtSingleSiteConfiguration | JtMultisiteConfiguration;

export interface JtConfigurationBase {
  port: number;
  hostname?: string;
  /**
   * Number of reverse-proxy hops in front of the server (e.g. `1` for a single nginx),
   * or `false` if the server is directly exposed. Passed to Express's `trust proxy`.
   * Default is `false`.
   */
  trustProxy?: number | boolean | string;
  /**
   * Default is `"http"`.
   */
  publicProtocol?: "http" | "https";
  publicPort?: number;
  adminUiPort?: number;
  flatSubDomain?: JtFlatSubDomainConf;

  allowRobots: boolean;
  enableCache?: boolean;
  immutableAssets?: boolean;
  /**
   * For example: `"14d"`.
   */
  cacheTimeToIdle?: string | "disabled" | "infinite";
  clearCacheAfterStart?: boolean;
  clearImageCacheAfterStart?: boolean;
  logLevel?: "silent" | "error" | "warn" | "info" | "stats" | "debug" | "trace";
  /**
   * Omit for stdout.
   */
  logFile?: string;
  graphqlDevTools?: boolean;
  generateMissingDatabases?: boolean;
  googleAuth?: JtGoogleAuthConf;
  imageProcessor?: JtImageProcessorConf;
  localDevAccount?: JtLocalDevAccountConf;
  platformAdminAccounts?: JtPlatformAdminAccountConf[];
  plugins?: JtPluginStaticConfiguration[];
  httpRedirections?: JtHttpRedirection[];
}

export interface JtFlatSubDomainConf {
  portTemplate: string;
}

export interface JtHttpRedirection {
  fromFqdn: string;
  to: string;
  mapPaths?: {
    [fromRegex: string]: string;
  };
  preservePath?: boolean;
}

export interface JtSingleSiteConfiguration extends JtConfigurationBase {
  singleSite: JtSingleSiteConf;
}

export interface JtMultisiteConfiguration extends JtConfigurationBase {
  platform: {
    dataDir: string;
  };
  sitePacks: JtSitePackConf[];
}

export interface JtSingleSiteConf {
  aliases?: JtSiteAlias[];
  siteDir: string;
  dataDir: string;
  cacheDir: string;
  backupDir: string;
  fqdn: string;
  redirectWww?: boolean;
  /* Default value is `true`. */
  trusted?: boolean;
  /** Enable auto-login via URL parameter (unsafe, for dev/demo sites only) */
  allowUnsafeLogin?: boolean;
}

export type JtSitePackConf =
  | JtFqdnSitePackConf
  | JtSubDomainSitePackConf
  | JtFlatSubDomainSitePackConf;

export interface JtSitePackConfBase {
  aliases?: JtSiteAlias[];
  packName: string;
  sitesDir?: string;
  dataDir: string;
  cacheDir: string;
  backupDir: string;
  redirectWww?: boolean;
  /* Default value is `true`. */
  trusted?: boolean;
  /** Enable auto-login via URL parameter (unsafe, for dev/demo sites only) */
  allowUnsafeLogin?: boolean;
}

export interface JtFqdnSitePackConf extends JtSitePackConfBase {
  serveOn: "fqdn";
}

export interface JtSubDomainSitePackConf extends JtSitePackConfBase {
  serveOn: "subDomain";
  parentDomain: string;
}

export interface JtFlatSubDomainSitePackConf extends JtSitePackConfBase {
  serveOn: "flatSubDomain";
  parentDomain: string;
  parentSubDomain?: string;
}

export interface JtGoogleAuthConf {
  disabled?: boolean;
  fqdn: string;
  clientId: string;
  clientSecret: string;
}

export interface JtImageProcessorConf {
  cpuCoresPerFile?: number;
  allowConcurrency?: boolean;
}

export interface JtLocalDevAccountConf {
  email: string;
  name: string;
  password: string;
}

export interface JtPlatformAdminAccountConf {
  email: string;
  name: string;
}

export interface JtPluginStaticConfiguration {
  name: string;
  disabled?: boolean;
  platform?: boolean;
  configuration?: {
    [key: string]: unknown;
  };
}

export type JtSiteAlias = JtSubDomainSiteAlias | JtFlatSubDomainSiteAlias;

export interface JtSiteAliasBase {
  /** Unique within the pack. Lets a consumer ask for "the same alias" of another pack. */
  name: string;
  /** Defaults to the global `publicProtocol`. */
  publicProtocol?: "http" | "https";
}

export interface JtSubDomainSiteAlias extends JtSiteAliasBase {
  serveOn: "subDomain";
  parentDomain: string;
}

export interface JtFlatSubDomainSiteAlias extends JtSiteAliasBase {
  serveOn: "flatSubDomain";
  parentDomain: string;
  parentSubDomain?: string;
}
