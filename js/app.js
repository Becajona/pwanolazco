// Módulo principal para la lección PWA.
// Genera contenidos aleatorios, incluye citas APA y maneja
// las secciones de concepto, refuerzo interactivo y evaluación.

// Utilidades para generar aleatorios
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Definición de lecciones con conceptos, citas, actividades e evaluación
const lessons = [
  {
    title: 'Estadística descriptiva',
    concept: `La estadística descriptiva se centra en presentar los datos mediante tablas y gráficos para describir el comportamiento de las variables sin realizar inferencias sobre una población<sup>[1]</sup>. Estos métodos permiten resumir grandes volúmenes de información de forma comprensible<sup>[1]</sup>.`,
    footnotes: [
      'Posada Hernández, G. J. (2016). <em>Elementos básicos de estadística descriptiva</em>. Fundación Universitaria Luis Amigó. Recuperado de https://www.funlam.edu.co/uploads/fondoeditorial/120_Ebook-elementos_basicos.pdf'
    ],
    interactive: {
      type: 'mean',
      description: 'Calcula el promedio de los siguientes datos.'
    },
    interactiveInfo: `\
      <p>El <strong>promedio</strong> (o media aritmética) es una medida de tendencia central que se calcula sumando todos los valores de un conjunto de datos y dividiendo entre la cantidad de datos. Esta medida nos permite resumir un conjunto de observaciones en un solo número representativo.</p>
      <figure><img src="assets/media.png" alt="Representación del promedio" style="max-width:100%; height:auto;"><figcaption>Ejemplo de representación de la media en un conjunto de datos.</figcaption></figure>
    `,
    evaluationInfo: `\
      <ul>
        <li>La estadística descriptiva resume la información sin realizar inferencias.</li>
        <li>Utiliza tablas, gráficos (histogramas, diagramas de barras) y medidas numéricas (media, mediana, moda).</li>
        <li>Permite comprender datos de forma rápida y accesible.</li>
      </ul>
    `,
    evaluation: {
      questions: [
        {
          text: '¿Cuál es el propósito principal de la estadística descriptiva?',
          options: [
            'Realizar inferencias sobre poblaciones a partir de muestras.',
            'Describir y resumir la información mediante tablas y gráficas.',
            'Predecir comportamientos futuros.'
          ],
          answer: 1
        },
        {
          text: '¿Cuál de las siguientes afirmaciones describe mejor a la estadística descriptiva?',
          options: [
            'Se utiliza únicamente para variables cualitativas.',
            'Utiliza tablas y gráficas para presentar datos sin inferir conclusiones.',
            'Solo se enfoca en cálculos de probabilidad.'
          ],
          answer: 1
        },
        {
          text: 'La estadística descriptiva incluye:',
          options: [
            'Solo cálculos de probabilidad.',
            'Métodos para describir y resumir datos mediante gráficos, tablas y medidas numéricas.',
            'Técnicas para predecir variables a futuro.'
          ],
          answer: 1
        },
        {
          text: '¿Cuál de las siguientes NO es una función de la estadística descriptiva?',
          options: [
            'Calcular promedios y medianas.',
            'Representar datos con diagramas de barras e histogramas.',
            'Realizar pruebas de hipótesis sobre una población.'
          ],
          answer: 2
        },
        {
          text: 'Selecciona la afirmación correcta:',
          options: [
            'La estadística descriptiva siempre requiere modelos matemáticos complejos.',
            'Permite comprender datos de manera rápida y accesible.',
            'Solo se aplica a ciencias sociales.'
          ],
          answer: 1
        }
      ]
    }
  },
  {
    title: 'Histogramas',
    concept: `Un histograma es un gráfico compuesto por un conjunto de rectángulos que representan intervalos en el eje horizontal y frecuencias en el vertical. Se usa para variables cuantitativas continuas<sup>[1]</sup>. Cada barra del histograma ocupa el ancho de un intervalo y su área es proporcional al número de datos que caen en dicho intervalo<sup>[1]</sup>. Estos gráficos permiten observar la concentración de los datos y ayudan a identificar patrones en la distribución<sup>[2]</sup>.`,
    footnotes: [
      'Posada Hernández, G. J. (2016). <em>Elementos básicos de estadística descriptiva</em>. Fundación Universitaria Luis Amigó. Recuperado de https://www.funlam.edu.co/uploads/fondoeditorial/120_Ebook-elementos_basicos.pdf',
      'Rivera Vargas, H. G. (s.f.). <em>Representaciones gráficas</em>. Universidad Nacional Autónoma de México. Recuperado de https://tuaulavirtual.educatic.unam.mx/pluginfile.php/2512631/mod_resource/content/2/Representaciones%20gr%C3%A1ficas.pdf'
    ],
    interactive: {
      type: 'histogram',
      description: 'Observa el siguiente conjunto de datos e identifica el intervalo con mayor frecuencia.'
    },
    interactiveInfo: `\
      <p>Los <strong>histogramas</strong> se utilizan para representar datos cuantitativos continuos agrupados en intervalos, llamados clases. Cada barra adyacente representa un intervalo de valores y su altura indica la frecuencia (o cantidad de datos) en ese intervalo.</p>
      <figure><img src="assets/histograma.png" alt="Ejemplo de histograma" style="max-width:100%; height:auto;"><figcaption>Ejemplo de histograma con datos de muestra.</figcaption></figure>
    `,
    evaluationInfo: `\
      <ul>
        <li>Los histogramas son adecuados para variables continuas y muestran la forma de la distribución.</li>
        <li>Las barras son contiguas y tienen el mismo ancho; los intervalos se muestran en el eje horizontal.</li>
        <li>La altura de cada barra es proporcional al número de datos en el intervalo.</li>
      </ul>
    `,
    evaluation: {
      questions: [
        {
          text: '¿Para qué tipo de variables se utilizan los histogramas?',
          options: [
            'Cualitativas.',
            'Cuantitativas continuas.',
            'Dicótomicas.'
          ],
          answer: 1
        },
        {
          text: '¿Qué representa el área de cada barra en un histograma?',
          options: [
            'El número de datos que pertenecen a ese intervalo.',
            'El valor máximo del intervalo.',
            'La suma de los datos del intervalo.'
          ],
          answer: 0
        },
        {
          text: 'El ancho de las barras en un histograma:',
          options: [
            'Debe ser diferente para cada intervalo.',
            'Es igual para todos los intervalos.',
            'Depende de la frecuencia de cada intervalo.'
          ],
          answer: 1
        },
        {
          text: '¿Cuál de las siguientes afirmaciones es verdadera sobre los histogramas?',
          options: [
            'Muestran la distribución de datos cualitativos.',
            'Los intervalos se colocan en el eje horizontal.',
            'Las barras deben tener un espacio visible entre sí para variables continuas.'
          ],
          answer: 1
        },
        {
          text: '¿Qué información proporciona un histograma sobre los datos?',
          options: [
            'La forma de la distribución y la concentración de los valores.',
            'El valor exacto de cada dato.',
            'La relación entre dos variables.'
          ],
          answer: 0
        },
        {
          text: '¿Cómo se llaman los intervalos que conforman un histograma?',
          options: [
            'Clases o clases agrupadas.',
            'Marcadores de posición.',
            'Etiquetas.'
          ],
          answer: 0
        }
      ]
    }
  },
  {
    title: 'Polígonos de frecuencias',
    concept: `Un polígono de frecuencias es una línea que une las marcas de clase (puntos medios de cada intervalo) con sus respectivas frecuencias para variables continuas<sup>[1]</sup>. Se construye dibujando segmentos que conectan los puntos que representan la frecuencia de cada clase<sup>[1]</sup>. Estos gráficos también permiten observar la concentración de los datos y la forma de su distribución<sup>[2]</sup>.`,
    footnotes: [
      'Posada Hernández, G. J. (2016). <em>Elementos básicos de estadística descriptiva</em>. Fundación Universitaria Luis Amigó. Recuperado de https://www.funlam.edu.co/uploads/fondoeditorial/120_Ebook-elementos_basicos.pdf',
      'Rivera Vargas, H. G. (s.f.). <em>Representaciones gráficas</em>. Universidad Nacional Autónoma de México. Recuperado de https://tuaulavirtual.educatic.unam.mx/pluginfile.php/2512631/mod_resource/content/2/Representaciones%20gr%C3%A1ficas.pdf'
    ],
    interactive: {
      type: 'polygon',
      description: 'Analiza el conjunto de datos y elige el intervalo cuya frecuencia es mayor.'
    },
    interactiveInfo: `\
      <p>Un <strong>polígono de frecuencias</strong> es un gráfico formado al unir con segmentos de recta los puntos que representan las marcas de clase y sus frecuencias. Este gráfico permite observar la forma de la distribución de una variable continua.</p>
      <figure><img src="assets/poligono.png" alt="Ejemplo de polígono de frecuencias" style="max-width:100%; height:auto;"><figcaption>Ejemplo de un polígono de frecuencias.</figcaption></figure>
    `,
    evaluationInfo: `\
      <ul>
        <li>Los polígonos de frecuencias se construyen a partir de las marcas de clase y las frecuencias de cada intervalo.</li>
        <li>Se unen los puntos con segmentos de recta para visualizar la forma de la distribución.</li>
        <li>Se añaden puntos en los extremos conectados al eje horizontal para cerrar la figura.</li>
      </ul>
    `,
    evaluation: {
      questions: [
        {
          text: '¿Cómo se construye un polígono de frecuencias?',
          options: [
            'Mediante rectángulos de igual ancho.',
            'Uniendo las marcas de clase con líneas que representan frecuencias.',
            'Agrupando los datos cualitativos en columnas.'
          ],
          answer: 1
        },
        {
          text: '¿Qué indica el punto más alto del polígono de frecuencias?',
          options: [
            'El valor máximo de la variable.',
            'La clase con la mayor frecuencia.',
            'El número de clases en el conjunto de datos.'
          ],
          answer: 1
        },
        {
          text: 'El polígono de frecuencias se traza utilizando:',
          options: [
            'Las esquinas de las barras del histograma.',
            'Las marcas de clase y las frecuencias de cada intervalo.',
            'Las frecuencias acumuladas.'
          ],
          answer: 1
        },
        {
          text: 'En un polígono de frecuencias, ¿por qué se unen los puntos extremos con el eje horizontal?',
          options: [
            'Para cerrar la figura y mejorar la interpretación.',
            'Para recalcular la media.',
            'Para aumentar la altura del gráfico.'
          ],
          answer: 0
        },
        {
          text: '¿Qué permite observar un polígono de frecuencias con claridad?',
          options: [
            'La tendencia central y la dispersión de los datos.',
            'La exactitud de cada valor individual.',
            'El número de clases utilizadas.'
          ],
          answer: 0
        },
        {
          text: '¿Cuál es la relación entre un histograma y un polígono de frecuencias?',
          options: [
            'Se construyen con datos cualitativos.',
            'El polígono conecta los puntos medios de las barras del histograma.',
            'El histograma utiliza una línea para unir las marcas de clase.'
          ],
          answer: 1
        }
      ]
    }
  },
  {
    title: 'Diagramas de barras',
    concept: `Los diagramas de barras son gráficos ampliamente usados para variables discretas o cualitativas. Cada barra representa una categoría y su altura (o longitud) es proporcional a la frecuencia de dicha categoría<sup>[1]</sup>. Las barras pueden orientarse vertical u horizontalmente y deben tener el mismo ancho<sup>[1]</sup>.`,
    footnotes: [
      'Posada Hernández, G. J. (2016). <em>Elementos básicos de estadística descriptiva</em>. Fundación Universitaria Luis Amigó. Recuperado de https://www.funlam.edu.co/uploads/fondoeditorial/120_Ebook-elementos_basicos.pdf'
    ],
    interactive: {
      type: 'bar',
      description: 'Consulta los datos de cada categoría y selecciona la que tiene mayor frecuencia.'
    },
    interactiveInfo: `\
      <p>Los <strong>diagramas de barras</strong> se utilizan para representar variables cualitativas o cuantitativas discretas. Cada barra separada representa una categoría y su altura (o longitud) es proporcional a la frecuencia de esa categoría.</p>
      <figure><img src="assets/barras.png" alt="Ejemplo de diagrama de barras" style="max-width:100%; height:auto;"><figcaption>Ejemplo de diagrama de barras con categorías y frecuencias.</figcaption></figure>
    `,
    evaluationInfo: `\
      <ul>
        <li>Los diagramas de barras son adecuados para variables cualitativas o discretas.</li>
        <li>Las barras deben tener el mismo ancho y estar separadas entre sí.</li>
        <li>La altura de cada barra representa la frecuencia o el porcentaje de la categoría.</li>
      </ul>
    `,
    evaluation: {
      questions: [
        {
          text: '¿Para qué tipo de variables se recomienda usar diagramas de barras?',
          options: [
            'Cualitativas o cuantitativas discretas.',
            'Cuantitativas continuas.',
            'Variables temporales.'
          ],
          answer: 0
        },
        {
          text: 'En un diagrama de barras, ¿qué debe ser igual para todas las barras?',
          options: [
            'La altura.',
            'El ancho.',
            'El color.'
          ],
          answer: 1
        },
        {
          text: 'En un diagrama de barras, la separación entre las barras indica:',
          options: [
            'Una relación continua entre categorías.',
            'Que las categorías son discretas e independientes.',
            'Que la frecuencia es proporcional a la separación.'
          ],
          answer: 1
        },
        {
          text: '¿Cuál es la principal diferencia entre un histograma y un diagrama de barras?',
          options: [
            'El histograma representa datos cualitativos y el diagrama de barras datos cuantitativos.',
            'El histograma usa barras adyacentes para variables continuas y el diagrama de barras barras separadas para variables discretas.',
            'No hay diferencia, ambos se usan para los mismos datos.'
          ],
          answer: 1
        },
        {
          text: '¿Qué se debe considerar al elaborar un diagrama de barras?',
          options: [
            'Mantener el mismo ancho de barra para cada categoría.',
            'Utilizar intervalos numéricos en el eje horizontal.',
            'Unir las barras con líneas.'
          ],
          answer: 0
        },
        {
          text: '¿Cómo se determina la altura de cada barra en un diagrama de barras?',
          options: [
            'Según la frecuencia o el porcentaje de la categoría.',
            'Según la edad del autor del gráfico.',
            'Según el número total de categorías.'
          ],
          answer: 0
        }
      ]
    }
  }
];

// Selecciona aleatoriamente una lección
function getRandomLesson() {
  const index = randomInt(0, lessons.length - 1);
  return lessons[index];
}

// Estado global de la lección actual y el paso
let currentLesson = null;
let currentStep = 0; // 0: concepto, 1: interactivo, 2: evaluación

// Muestra la sección según el paso e inicializa el contenido
function showStep(step) {
  currentStep = step;
  const conceptSection = document.getElementById('concept-section');
  const interactiveSection = document.getElementById('interactive-section');
  const evaluationSection = document.getElementById('evaluation-section');
  // Ocultar todas las secciones
  conceptSection.style.display = 'none';
  interactiveSection.style.display = 'none';
  evaluationSection.style.display = 'none';
  // Mostrar la sección correspondiente y generar contenido
  if (step === 0) {
    renderConcept(currentLesson);
    conceptSection.style.display = 'block';
  } else if (step === 1) {
    renderInteractive(currentLesson);
    interactiveSection.style.display = 'block';
  } else if (step === 2) {
    renderEvaluation(currentLesson);
    evaluationSection.style.display = 'block';
  }
}

// Muestra la sección de concepto y genera las citas APA
function renderConcept(lesson) {
  const conceptSection = document.getElementById('concept-section');
  let html = `<h2>${lesson.title}</h2><p>${lesson.concept}</p>`;
  // Lista de notas al pie
  const footnotes = lesson.footnotes;
  if (footnotes && footnotes.length > 0) {
    html += '<div class="footnotes"><ol>';
    footnotes.forEach((note, idx) => {
      const num = idx + 1;
      html += `<li id="fn-${num}">${note}</li>`;
    });
    html += '</ol></div>';
  }
  // Botón siguiente
  html += '<button class="action" id="btn-next-concept">Siguiente</button>';
  conceptSection.innerHTML = html;
  // Evento para avanzar
  const nextBtn = document.getElementById('btn-next-concept');
  nextBtn.addEventListener('click', () => {
    showStep(1);
  });
}

// Crea la sección interactiva dependiendo del tipo
function renderInteractive(lesson) {
  const interactiveSection = document.getElementById('interactive-section');
  interactiveSection.innerHTML = '';
  // Encabezado de la actividad
  const heading = document.createElement('h3');
  heading.textContent = 'Refuerzo interactivo';
  interactiveSection.appendChild(heading);
  // Información adicional con imagen
  const infoDiv = document.createElement('div');
  infoDiv.innerHTML = lesson.interactiveInfo;
  interactiveSection.appendChild(infoDiv);
  const desc = document.createElement('p');
  desc.textContent = lesson.interactive.description;
  interactiveSection.appendChild(desc);
  // Contenedor del dataset
  const datasetDiv = document.createElement('div');
  datasetDiv.className = 'dataset';
  interactiveSection.appendChild(datasetDiv);
  // Contenedor de opciones
  const optionsDiv = document.createElement('div');
  optionsDiv.className = 'options';
  interactiveSection.appendChild(optionsDiv);
  // Botón de verificación
  const button = document.createElement('button');
  button.className = 'action';
  button.textContent = 'Verificar';
  interactiveSection.appendChild(button);
  // Mensaje de retroalimentación
  const feedback = document.createElement('div');
  feedback.className = 'feedback';
  interactiveSection.appendChild(feedback);
  // Botón siguiente
  const nextBtn = document.createElement('button');
  nextBtn.className = 'action';
  nextBtn.textContent = 'Siguiente';
  interactiveSection.appendChild(nextBtn);

  // Generar dataset y opciones según el tipo
  let correctIndex = 0;
  if (lesson.interactive.type === 'mean') {
    // Generar datos aleatorios y calcular promedio
    const count = randomInt(5, 8);
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push(randomInt(1, 20));
    }
    const sum = data.reduce((a, b) => a + b, 0);
    const mean = (sum / data.length);
    const meanRounded = Math.round(mean * 10) / 10;
    const choices = [meanRounded];
    let diff1 = Math.round((meanRounded + randomInt(1, 3)) * 10) / 10;
    let diff2 = Math.round((meanRounded - randomInt(1, 3)) * 10) / 10;
    if (diff1 === meanRounded) diff1 += 1;
    if (diff2 === meanRounded || diff2 === diff1) diff2 -= 1;
    choices.push(diff1);
    choices.push(diff2);
    const shuffled = shuffle(choices);
    correctIndex = shuffled.indexOf(meanRounded);
    datasetDiv.textContent = data.join(', ');
    shuffled.forEach((choice, idx) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'interactive';
      radio.value = idx;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(` ${choice}`));
      optionsDiv.appendChild(label);
    });
  } else if (lesson.interactive.type === 'histogram') {
    const count = randomInt(10, 15);
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push(randomInt(0, 30));
    }
    const bins = {
      '0-10': 0,
      '11-20': 0,
      '21-30': 0
    };
    data.forEach(num => {
      if (num <= 10) bins['0-10'] += 1;
      else if (num <= 20) bins['11-20'] += 1;
      else bins['21-30'] += 1;
    });
    const binEntries = Object.entries(bins);
    let maxBin = binEntries[0][0];
    let maxCount = binEntries[0][1];
    binEntries.forEach(([key, val]) => {
      if (val > maxCount) {
        maxCount = val;
        maxBin = key;
      }
    });
    const choices = binEntries.map(([key]) => key);
    const shuffled = shuffle(choices);
    correctIndex = shuffled.indexOf(maxBin);
    datasetDiv.textContent = data.join(', ');
    shuffled.forEach((choice, idx) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'interactive';
      radio.value = idx;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(` ${choice}`));
      optionsDiv.appendChild(label);
    });
  } else if (lesson.interactive.type === 'polygon') {
    const count = randomInt(8, 12);
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push(randomInt(0, 40));
    }
    const bins = {
      '0-10': 0,
      '10-20': 0,
      '20-30': 0,
      '30-40': 0
    };
    data.forEach(num => {
      if (num < 10) bins['0-10'] += 1;
      else if (num < 20) bins['10-20'] += 1;
      else if (num < 30) bins['20-30'] += 1;
      else bins['30-40'] += 1;
    });
    let maxBin = '0-10';
    let maxCount = bins['0-10'];
    Object.keys(bins).forEach(key => {
      if (bins[key] > maxCount) {
        maxCount = bins[key];
        maxBin = key;
      }
    });
    const choices = Object.keys(bins);
    const shuffled = shuffle(choices);
    correctIndex = shuffled.indexOf(maxBin);
    datasetDiv.textContent = data.join(', ');
    shuffled.forEach((choice, idx) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'interactive';
      radio.value = idx;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(` ${choice}`));
      optionsDiv.appendChild(label);
    });
  } else if (lesson.interactive.type === 'bar') {
    const categories = ['Azul', 'Rojo', 'Verde', 'Amarillo', 'Naranja'];
    const counts = {};
    categories.forEach(cat => {
      counts[cat] = randomInt(1, 10);
    });
    let maxCat = categories[0];
    let maxCount = counts[maxCat];
    categories.forEach(cat => {
      if (counts[cat] > maxCount) {
        maxCount = counts[cat];
        maxCat = cat;
      }
    });
    const shuffled = shuffle(categories);
    correctIndex = shuffled.indexOf(maxCat);
    datasetDiv.innerHTML = Object.entries(counts)
      .map(([cat, cnt]) => `${cat}: ${cnt}`)
      .join('<br>');
    shuffled.forEach((choice, idx) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'interactive';
      radio.value = idx;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(` ${choice}`));
      optionsDiv.appendChild(label);
    });
  }
  // Manejador de verificación
  button.addEventListener('click', () => {
    const selected = interactiveSection.querySelector('input[name="interactive"]:checked');
    if (!selected) {
      feedback.textContent = 'Selecciona una opción.';
      feedback.className = 'feedback incorrect';
      return;
    }
    const selectedIndex = parseInt(selected.value);
    if (selectedIndex === correctIndex) {
      feedback.textContent = '¡Correcto!';
      feedback.className = 'feedback correct';
    } else {
      feedback.textContent = 'Incorrecto.';
      feedback.className = 'feedback incorrect';
    }
  });
  // Manejador para avanzar a la evaluación
  nextBtn.addEventListener('click', () => {
    showStep(2);
  });
}

// Genera la sección de evaluación y maneja la calificación
function renderEvaluation(lesson) {
  const evaluationSection = document.getElementById('evaluation-section');
  evaluationSection.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = 'Evaluación';
  evaluationSection.appendChild(heading);
  // Información de refuerzo para la evaluación
  const infoDiv = document.createElement('div');
  infoDiv.innerHTML = lesson.evaluationInfo;
  evaluationSection.appendChild(infoDiv);
  // Contenedor de preguntas
  const questionContainers = [];
  lesson.evaluation.questions.forEach((q, qIndex) => {
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question';
    const questionText = document.createElement('p');
    questionText.textContent = q.text;
    questionDiv.appendChild(questionText);
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    q.options.forEach((opt, optIndex) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `eval-${qIndex}`;
      radio.value = optIndex;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(` ${opt}`));
      optionsDiv.appendChild(label);
    });
    questionDiv.appendChild(optionsDiv);
    evaluationSection.appendChild(questionDiv);
    questionContainers.push({question: q, element: questionDiv});
  });
  // Botón para enviar
  const submitBtn = document.createElement('button');
  submitBtn.className = 'action';
  submitBtn.textContent = 'Calificar';
  evaluationSection.appendChild(submitBtn);
  const resultsDiv = document.createElement('div');
  resultsDiv.className = 'results';
  evaluationSection.appendChild(resultsDiv);
  submitBtn.addEventListener('click', () => {
    let correct = 0;
    questionContainers.forEach(({question}, idx) => {
      const selected = evaluationSection.querySelector(`input[name="eval-${idx}"]:checked`);
      const correctIndex = question.answer;
      if (selected && parseInt(selected.value) === correctIndex) {
        correct++;
      }
    });
    const total = questionContainers.length;
    resultsDiv.textContent = `Has obtenido ${correct} de ${total} respuestas correctas.`;
  });
}

// Inicializa la lección al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  currentLesson = getRandomLesson();
  showStep(0);
});