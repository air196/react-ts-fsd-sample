interface ViteTypeOptions {
  // By adding this line, you can make the type of ImportMetaEnv strict
  // to disallow unknown keys.
  // strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
  readonly APP_API_BASE_URL: string | undefined
  readonly APP_COMPANY_PHONE: string | undefined
  readonly APP_COMPANY_EMAIL: string | undefined
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}