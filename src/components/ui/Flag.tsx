export default function Flag({ code, name, size = 22 }: { code: string; name: string; size?: number }) {
  return (
    <img
      className="flag-img"
      src={`https://flagcdn.com/w80/${code}.png`}
      alt={`${name} flag`}
      width={size}
      height={Math.round(size * 0.72)}
      loading="lazy"
    />
  )
}