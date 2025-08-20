export default function Inscripcion() {
  return (
    <section className="py-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 delay-75 duration-100 ease-in-out" data-aos="fade-up">
        <div className="py-2 md:py-1 border-t border-gray-800">
          <div className="mx-auto max-w-2xl sm:py-8 lg:max-w-none lg:py-16">
            <div className="max-w-3xl mx-auto text-center pb-6 md:pb-8"> 
              <h2 className="text-4xl font-bold mb-2" id='premios'>Formulario de Inscripción</h2>
            </div>
            <div className="text-center">
              <a
                href="https://forms.gle/e5U9Fyyqy1JbioXc8"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-yellow-400 hover:bg-blue-500/80 hover:ring-2 ring-blue-700 text-black hover:text-gray-50 text-xl font-semibold py-2 px-8 rounded-full transition-colors"
              >
                INSCRIBETE AQUÍ!!!
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
