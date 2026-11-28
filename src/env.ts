import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({ PUBLIC_PAT: { public: true, static: true } })
