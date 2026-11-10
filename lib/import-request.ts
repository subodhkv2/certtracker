// The free 48-hour done-for-you spreadsheet import: the existing
// arrangement is email, not an in-app upload. The trial drip emails
// (app/api/cron/trial-drip/route.ts) are sent FROM hello@getcerttracker.com
// and tell the user to "reply to this email" with their spreadsheet — so
// the in-app import action is a mailto to that same address, with a
// prefilled subject and body. No new address, no new workflow, no new
// backend. Single-sourced here so every surface (dashboard empty state,
// onboarding checklist, packs page) points at the same address.
export const IMPORT_REQUEST_EMAIL = 'hello@getcerttracker.com'
export const IMPORT_REQUEST_MAILTO =
  'mailto:hello@getcerttracker.com?subject=Free%20spreadsheet%20import%20request&body=Hi%2C%0A%0AI%27d%20like%20the%20free%2048-hour%20spreadsheet%20import.%20My%20spreadsheet%20is%20attached.%0A%0AThanks!'
