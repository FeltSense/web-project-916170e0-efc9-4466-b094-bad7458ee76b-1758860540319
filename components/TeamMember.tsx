interface TeamMemberProps {
  name: string
  role: string
  bio?: string
  image?: string
}

export default function TeamMember({ name, role, bio, image }: TeamMemberProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 text-center">
      <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
        {image ? (
          <img src={image} alt={name} className="w-full h-full rounded-full object-cover" />
        ) : (
          <span className="text-gray-500 text-2xl">{name.charAt(0)}</span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-1">{name}</h3>
      <p className="text-primary-600 font-medium mb-3">{role}</p>
      {bio && <p className="text-gray-600 text-sm">{bio}</p>}
    </div>
  )
}