export default function ImageGallery({ images = [], name }) {
  if (!images.length) return null

  return (
    <section aria-labelledby="gallery-heading" className="mt-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Gallery</p>
          <h2 id="gallery-heading" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            {name} in pictures
          </h2>
        </div>
        <p className="hidden text-xs text-slate sm:block">Representative photography</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {images.map((image, index) => (
          <figure
            key={`${image.src}-${index}`}
            className={`relative overflow-hidden rounded-xl bg-mist ${
              index === 0 ? 'col-span-2 row-span-2 lg:col-span-2' : ''
            }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              width="1248"
              height="832"
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`w-full object-cover ${index === 0 ? 'h-56 sm:h-72 lg:h-80' : 'h-32 sm:h-36 lg:h-[9.5rem]'}`}
            />
          </figure>
        ))}
      </div>
    </section>
  )
}
