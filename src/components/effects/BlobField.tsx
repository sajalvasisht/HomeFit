export function BlobField() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-[20%] top-[-10%] h-[min(520px,50vh)] w-[min(520px,45vw)] animate-blob bg-gradient-to-br from-coral/25 via-sun/15 to-transparent blur-3xl" />
      <div className="absolute right-[-15%] top-[15%] h-[min(480px,45vh)] w-[min(480px,40vw)] animate-blob bg-gradient-to-bl from-lilac/22 via-sky/12 to-transparent blur-3xl [animation-delay:-4s]" />
      <div className="absolute bottom-[-5%] left-[30%] h-[min(400px,40vh)] w-[min(560px,50vw)] animate-blob bg-gradient-to-tr from-mint/18 to-transparent blur-3xl [animation-delay:-7s]" />
    </div>
  )
}
