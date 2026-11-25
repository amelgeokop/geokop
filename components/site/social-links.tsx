import { Facebook, Instagram } from "lucide-react"

const profiles = [
  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/geokop_bihac?fqnt=Y3JyNWt0N2o3Zmg0&utm_source=qr" },
  { label: "Facebook", icon: Facebook, href: "https://www.facebook.com/share/1ADbRLGdht/?mibextid=wwXIfr" },
]

export function SocialLinks() {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold">Pratite naše radove i na društvenim mrežama</p>
      <div className="flex flex-wrap gap-2">
        {profiles.map(({ label, icon: Icon, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-current px-3 py-2 text-sm font-semibold hover:underline">
            <Icon aria-hidden="true" className="h-4 w-4" />{label}
          </a>
        ))}
      </div>
    </div>
  )
}
