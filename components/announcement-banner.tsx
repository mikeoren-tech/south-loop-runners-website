import { LumaRsvpLink } from "@/components/luma-rsvp-link"

const HOLIDAY_PARTY_URL = "https://luma.com/kvoblp0n"

export function AnnouncementBanner() {
  return (
    <LumaRsvpLink
      url={HOLIDAY_PARTY_URL}
      className="block bg-gradient-to-r from-[#b4def7] to-[#d4ebfa] hover:from-[#a0d4f0] hover:to-[#c0e0f5] transition-colors"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-center md:text-left">
          <p className="text-gray-900 font-medium">
            🎉 You're invited to the SLR Holiday Party! Saturday, December 12 at 5 PM at The Staley.
          </p>
          <span className="bg-[#d92a31] hover:bg-[#b91f26] text-white font-semibold px-4 py-2 rounded-md whitespace-nowrap transition-colors">
            RSVP on Luma →
          </span>
        </div>
      </div>
    </LumaRsvpLink>
  )
}
