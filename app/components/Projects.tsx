<section className="pl-16 pr-6 py-40">

  {projects.map((p, i) => (
    <div
      key={i}
      className="py-12 border-t border-white/10"
    >
      <h2 className="text-5xl font-medium tracking-tight">
        {p.name}
      </h2>

      <p className="text-gray-500 mt-3 text-lg">
        {p.desc}
      </p>
    </div>
  ))}

</section>