import React from 'react';
import type { SlideData } from './types';

export const SLIDES: SlideData[] = [
  {
    id: 1,
    layout: 'full-bg',
    title: 'Al-Muwaddah',
    subtitle: 'Tecnología para la Armonía Conyugal',
    content: React.createElement('p', { className: "text-xl text-slate-300" }, 'Una propuesta de inversión'),
    image: { src: 'https://picsum.photos/1200/800?image=1043', alt: 'Pareja madura y elegante mirando un atardecer, con brazaletes discretos visibles.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 2,
    layout: 'split-left',
    title: 'El Problema Universal',
    content: React.createElement('div', { className: "space-y-6" },
      React.createElement('div', null,
        React.createElement('h3', { className: "text-2xl font-semibold text-amber-300 mb-2" }, '¿El Desafío?'),
        React.createElement('ul', { className: "list-disc list-inside space-y-2 text-lg text-slate-300" },
          React.createElement('li', null, 'Los pequeños roces del día a día en parejas de larga duración.'),
          React.createElement('li', null, 'Un tono de voz elevado, una queja, la impaciencia.'),
          React.createElement('li', null, 'Estos conflictos menores, si no se gestionan, se convierten en grietas que debilitan los cimientos de la familia.')
        )
      ),
      React.createElement('div', null,
        React.createElement('h3', { className: "text-2xl font-semibold text-amber-300 mb-2" }, 'La Solución Actual:'),
        React.createElement('ul', { className: "list-disc list-inside space-y-2 text-lg text-slate-300" },
          React.createElement('li', null, 'Terapia (a menudo con estigma).'),
          React.createElement('li', null, 'Discusiones (que escalan el conflicto).'),
          React.createElement('li', null, 'No existe una herramienta proactiva, discreta y culturalmente adaptada.')
        )
      )
    ),
    image: { src: 'https://picsum.photos/800/600?image=473', alt: 'Una pareja mayor en una discusión silenciosa y tensa en su salón.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 3,
    layout: 'split-right',
    title: 'Análisis PESTEL',
    content: React.createElement('div', { className: "space-y-4 text-lg text-slate-300" },
      React.createElement('p', null, React.createElement('strong', { className: "text-amber-300" }, 'Político:'), ' Gobiernos que promueven la estabilidad familiar como pilar social.'),
      React.createElement('p', null, React.createElement('strong', { className: "text-amber-300" }, 'Económico:'), ' Segmento con poder adquisitivo consolidado que valora inversiones en bienestar.'),
      React.createElement('p', null, React.createElement('strong', { className: "text-amber-300" }, 'Social:'), ' La armonía familiar y la discreción son valores supremos. El respeto mutuo es clave.'),
      React.createElement('p', null, React.createElement('strong', { className: "text-amber-300" }, 'Tecnológico:'), ' Adopción de tecnología simple y útil, que no sea intrusiva. La facilidad de uso es primordial.')
    ),
    image: { src: 'https://picsum.photos/800/600?image=1075', alt: 'Mujer árabe sola, pensativa y con semblante sereno.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 4,
    layout: 'split-left',
    title: 'Nuestra Solución: Al-Muwaddah',
    content: React.createElement('div', { className: "space-y-6" },
      React.createElement('div', null,
        React.createElement('p', { className: "text-lg text-slate-300 mb-4" }, 'No es un juguete. Es una herramienta de corrección conductual elegante.'),
        React.createElement('ul', { className: "list-disc list-inside space-y-2 text-lg text-slate-300" },
          React.createElement('li', null, React.createElement('strong', { className: "text-amber-300" }, 'Diseño:'), ' Brazaletes clásicos y sobrios. Se confunden con una joya tradicional.'),
          React.createElement('li', null, React.createElement('strong', { className: "text-amber-300" }, 'Funcionalidad Clave:'), ' Señal de Alerta Discreta. Una suave vibración como recordatorio táctil y privado para la autorregulación.'),
          React.createElement('li', null, React.createElement('strong', { className: "text-amber-300" }, 'Simplicidad Total:'), ' Sin app. Sin pantalla. Sin complicaciones. Privacidad 100% garantizada.')
        )
      )
    ),
    image: { src: 'https://picsum.photos/800/600?image=553', alt: 'Foto de un elegante brazalete en la muñeca de una mujer.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 5,
    layout: 'split-right',
    title: 'Demostración de Uso',
    content: React.createElement('div', { className: "space-y-4" },
      React.createElement('p', { className: "text-lg text-slate-300" }, 'Imagine una discusión que comienza a escalar en la cocina. La tensión aumenta.'),
      React.createElement('p', { className: "text-lg text-slate-300" }, 'El marido, desde el salón, percibe el tono elevado. En lugar de responder verbalmente y agravar la situación, presiona discretamente su brazalete.'),
      React.createElement('p', { className: "text-lg text-slate-300" }, 'La esposa siente una suave vibración. Es un recordatorio silencioso y acordado entre ambos. Un momento para pausar, respirar y reconsiderar. El conflicto se disipa antes de empezar.'),
      React.createElement('p', { className: "text-xl font-semibold text-amber-300 mt-4" }, 'Es un puente de comunicación, no un castigo.')
    ),
    image: { src: 'https://picsum.photos/800/600?image=989', alt: 'Un hombre usando el brazalete mientras su esposa está en la cocina en segundo plano.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 6,
    layout: 'split-left',
    title: 'El Producto',
    content: React.createElement('div', { className: "space-y-4" },
      React.createElement('p', { className: "text-lg text-slate-300" }, 'Diseñados con materiales de la más alta calidad para durar toda una vida, como la relación que buscan fortalecer.'),
      React.createElement('ul', { className: "list-disc list-inside space-y-2 text-lg text-slate-300" },
        React.createElement('li', null, 'Cuero genuino y metales hipoalergénicos.'),
        React.createElement('li', null, 'Disponibles en varios acabados para hombre y mujer.'),
        React.createElement('li', null, 'Batería de larga duración (más de 15 días).'),
        React.createElement('li', null, 'Resistente al agua para el uso diario.')
      )
    ),
    image: { src: 'https://picsum.photos/800/600?image=225', alt: 'Varias fotos de los brazaletes, mostrando diferentes estilos y materiales.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 7,
    layout: 'split-right',
    title: 'Nuestro Mercado Objetivo',
    content: React.createElement('div', { className: "space-y-4" },
      React.createElement('h3', { className: "text-2xl font-bold text-amber-300" }, '"Los Guardianes de la Tradición"'),
      React.createElement('ul', { className: "list-disc list-inside space-y-2 text-lg text-slate-300" },
        React.createElement('li', null, 'Parejas +40 años, de entornos conservadores.'),
        React.createElement('li', null, 'Valores familiares muy arraigados.'),
        React.createElement('li', null, 'Buscan preservar la armonía y el respeto, evitando el conflicto abierto.'),
        React.createElement('li', null, 'Un segmento con alto poder adquisitivo, leal y desatendido por la tecnología de consumo.')
      ),
      React.createElement('p', { className: "text-lg text-slate-300 pt-2" }, 'No buscan un juego; buscan una herramienta seria para la paz de su hogar.')
    ),
    image: { src: 'https://picsum.photos/800/600?image=838', alt: 'Una feliz familia árabe completa, de varias generaciones, sonriendo.' },
    bgColor: 'bg-slate-900'
  },
   {
    id: 8,
    layout: 'split-left',
    title: 'Oportunidad de Mercado',
    content: React.createElement('div', { className: "space-y-4" },
      React.createElement('p', { className: "text-lg text-slate-300" }, 'Nos enfocamos inicialmente en los mercados de mayor poder adquisitivo y afinidad cultural en la región del Golfo.'),
      React.createElement('ul', { className: "list-disc list-inside space-y-2 text-lg text-slate-300" },
        React.createElement('li', null, 'Emiratos Árabes Unidos'),
        React.createElement('li', null, 'Arabia Saudita'),
        React.createElement('li', null, 'Qatar'),
        React.createElement('li', null, 'Kuwait')
      ),
      React.createElement('p', { className: "text-lg text-slate-300 pt-2" }, 'Estos mercados combinan un alto respeto por la tradición familiar con una apertura a productos de lujo y bienestar de alta calidad.')
    ),
    image: { src: 'https://picsum.photos/800/600?image=585', alt: 'Un mapa estilizado de la península arábiga, destacando los países del Golfo.' },
    bgColor: 'bg-slate-900'
  },
   {
    id: 9,
    layout: 'split-right',
    title: 'Estrategia de Distribución',
    content: React.createElement('div', { className: "space-y-4" },
      React.createElement('h3', { className: "text-2xl font-bold text-amber-300" }, 'Confianza y Prestigio'),
      React.createElement('p', { className: "text-lg text-slate-300" }, 'Llegamos a nuestro cliente donde ya compra, en un entorno de lujo y exclusividad.'),
      React.createElement('ul', { className: "list-disc list-inside space-y-2 text-lg text-slate-300" },
        React.createElement('li', null, React.createElement('strong', null, 'Distribución Exclusiva:'), ' Joyerías de lujo y prestigio.'),
        React.createElement('li', null, React.createElement('strong', null, 'Promoción por Confianza:'), ' Marketing de boca a boca y recomendación de líderes comunitarios.'),
        React.createElement('li', null, React.createElement('strong', null, 'Publicidad Discreta:'), ' Revistas de familia, sociedad y lujo.')
      )
    ),
    image: { src: 'https://picsum.photos/800/600?image=292', alt: 'Interior de una tienda árabe de lujo con un expositor de joyas.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 10,
    layout: 'four-quadrant',
    title: 'Análisis DAFO',
    content: React.createElement(React.Fragment, null,
      React.createElement('div', { className: "p-4 border border-green-400/50 rounded-lg" },
        React.createElement('h3', { className: "text-xl font-bold text-green-400 mb-2" }, 'Fortalezas'),
        React.createElement('ul', { className: "list-disc list-inside text-slate-300" },
          React.createElement('li', null, 'Propuesta de valor única y culturalmente adaptada.'),
          React.createElement('li', null, 'Respeto absoluto por la privacidad.'),
          React.createElement('li', null, 'Mercado desatendido y con recursos.')
        )
      ),
      React.createElement('div', { className: "p-4 border border-red-400/50 rounded-lg" },
        React.createElement('h3', { className: "text-xl font-bold text-red-400 mb-2" }, 'Debilidades'),
        React.createElement('ul', { className: "list-disc list-inside text-slate-300" },
          React.createElement('li', null, 'Requiere consentimiento mutuo.'),
          React.createElement('li', null, 'Concepto nuevo que requiere educación.')
        )
      ),
      React.createElement('div', { className: "p-4 border border-blue-400/50 rounded-lg" },
        React.createElement('h3', { className: "text-xl font-bold text-blue-400 mb-2" }, 'Oportunidades'),
        React.createElement('ul', { className: "list-disc list-inside text-slate-300" },
          React.createElement('li', null, 'Crear la categoría de "Tecnología para el Bienestar Familiar".'),
          React.createElement('li', null, 'Expansión a otros mercados tradicionales.'),
          React.createElement('li', null, 'Fidelización extrema del cliente.')
        )
      ),
      React.createElement('div', { className: "p-4 border border-yellow-400/50 rounded-lg" },
        React.createElement('h3', { className: "text-xl font-bold text-yellow-400 mb-2" }, 'Amenazas'),
        React.createElement('ul', { className: "list-disc list-inside text-slate-300" },
          React.createElement('li', null, 'Malentendidos sobre su naturaleza.'),
          React.createElement('li', null, 'Posibles críticas por "mecanizar" las relaciones.')
        )
      )
    ),
     bgColor: 'bg-slate-900'
  },
   {
    id: 11,
    layout: 'split-left',
    title: 'Responsabilidad Social y Ética',
    content: React.createElement('div', { className: "space-y-4" },
      React.createElement('h3', { className: "text-2xl font-bold text-amber-300" }, 'Nuestros Pilares'),
      React.createElement('ul', { className: "list-disc list-inside space-y-3 text-lg text-slate-300" },
        React.createElement('li', null, React.createElement('strong', null, 'Refuerzo de la Familia:'), ' Nuestro producto se alinea con el pilar fundamental de la sociedad: la unidad familiar.'),
        React.createElement('li', null, React.createElement('strong', null, 'Consentimiento Explícito:'), ' Se vende y funciona solo en pares. Es una herramienta de diálogo consensuado.'),
        React.createElement('li', null, React.createElement('strong', null, 'Privacidad por Diseño:'), ' Cero datos en la nube. La interacción solo existe entre los dos brazaletes.')
      )
    ),
    image: { src: 'https://picsum.photos/800/600?image=659', alt: 'Dos manos entrelazadas, con los brazaletes puestos, en un gesto de afecto.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 12,
    layout: 'split-right',
    title: 'Oportunidad de Inversión',
    content: React.createElement('div', { className: "space-y-6" },
      React.createElement('div', null,
        React.createElement('h3', { className: "text-2xl font-bold text-amber-300 mb-2" }, 'Solicitud'),
        React.createElement('p', { className: "text-lg text-slate-300" }, 'Estamos cerrando una ronda de ', React.createElement('strong', null, '$500,000'), ' para la producción inicial, desarrollo de canales y campaña de lanzamiento.')
      ),
      React.createElement('div', null,
        React.createElement('h3', { className: "text-2xl font-bold text-amber-300 mb-2" }, 'Proyección Año 1'),
        React.createElement('p', { className: "text-lg text-slate-300 mb-4" }, 'Captar el 0.05% del mercado objetivo potencial = ', React.createElement('strong', null, '$2.5M en ventas.')),
        React.createElement('div', { className: "w-full bg-slate-700 rounded-full h-8 flex items-center p-1" },
          React.createElement('div', { className: "bg-gradient-to-r from-amber-400 to-amber-600 h-6 rounded-full", style: { width: '15%' } }),
          React.createElement('span', { className: "pl-2 text-sm font-medium text-white" }, 'Año 1')
        ),
        React.createElement('div', { className: "w-full bg-slate-700 rounded-full h-8 mt-2 flex items-center p-1" },
          React.createElement('div', { className: "bg-gradient-to-r from-amber-400 to-amber-600 h-6 rounded-full", style: { width: '40%' } }),
          React.createElement('span', { className: "pl-2 text-sm font-medium text-white" }, 'Año 2 (Proy.)')
        ),
        React.createElement('div', { className: "w-full bg-slate-700 rounded-full h-8 mt-2 flex items-center p-1" },
          React.createElement('div', { className: "bg-gradient-to-r from-amber-400 to-amber-600 h-6 rounded-full", style: { width: '75%' } }),
          React.createElement('span', { className: "pl-2 text-sm font-medium text-white" }, 'Año 3 (Proy.)')
        )
      )
    ),
    image: { src: 'https://picsum.photos/800/600?image=1078', alt: 'Una pareja árabe mirando una pantalla juntos, como si estuvieran comprando online.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 13,
    layout: 'split-left',
    title: 'La Visión',
    content: React.createElement('div', { className: "space-y-4" },
      React.createElement('h3', { className: "text-2xl font-bold text-amber-300" }, 'De la Tensión a la Ternura'),
      React.createElement('p', { className: "text-lg text-slate-300" }, 'Invertir en Al-Muwaddah no es solo invertir en un dispositivo.'),
      React.createElement('p', { className: "text-xl font-semibold text-slate-100" }, 'Es invertir en armonía.'),
      React.createElement('p', { className: "text-xl font-semibold text-slate-100" }, 'Es invertir en entendimiento.'),
      React.createElement('p', { className: "text-xl font-semibold text-slate-100" }, 'Es invertir en la familia.')
    ),
    image: { src: 'https://picsum.photos/800/600?image=1074', alt: 'La misma pareja árabe del principio, ahora sonriéndose con tranquilidad y afecto.' },
    bgColor: 'bg-slate-900'
  },
  {
    id: 14,
    layout: 'full-bg',
    title: 'Gracias.',
    subtitle: '¿Preguntas?',
    image: { src: 'https://picsum.photos/1200/800?image=1084', alt: 'Un paisaje sereno y elegante.' },
    bgColor: 'bg-slate-900',
  },
];