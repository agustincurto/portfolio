import { PROFILE } from "./data"

export function decodeEmail() {
  return atob(PROFILE.emailEncoded).split("").reverse().join("")
}
