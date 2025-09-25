import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type UserAvatarProps = {
  name: string
  imageUrl?: string
}

function stringToColor(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  const color = Math.floor(
    (Math.abs(Math.sin(hash) * 16777215)) % 16777215
  ).toString(16)
  return `#${"000000".substring(0, 6 - color.length) + color}`
}

export const UserAvatar = ({ name, imageUrl }: UserAvatarProps) => {
  const getInitials = (fullName: string) => {
    const words = fullName.trim().split(" ")
    if (words.length === 1) return words[0][0]?.toUpperCase()
    return (words[0][0] + words[words.length - 1][0]).toUpperCase()
  }

  return (
    <Avatar>
      {imageUrl ? (
        <AvatarImage src={imageUrl} alt={name} />
      ) : null}
      <AvatarFallback
        className="text-white font-semibold"
        style={{ backgroundColor: stringToColor(name) }}
      >
        {getInitials(name)}
      </AvatarFallback>
    </Avatar>
  )
}
