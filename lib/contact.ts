export const WA_LINK = "https://wa.me/447473978201"
export const PHONE = "+447473978201"
export const PHONE_DISPLAY = "+44 7473 978201"
export const EMAIL = "connect@mayowaai.online"

export const TIKTOK = "https://www.tiktok.com/@mayowaaiagen"
export const TIKTOK_HANDLE = "@mayowaaiagen"
export const INSTAGRAM = "https://www.instagram.com/mrmayowaai"
export const INSTAGRAM_HANDLE = "@mrmayowaai"

export const UPWORK = "https://www.upwork.com/freelancers/~013f6d0a06a0f6d442"

export function waHref(text: string) {
  return `${WA_LINK}?text=${encodeURIComponent(text)}`
}
