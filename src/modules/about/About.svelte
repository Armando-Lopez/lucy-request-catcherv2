<script lang="ts">
  import indicator from '@/assets/indicator.png';
</script>

<div class="h-full space-y-4">
  <div id="intro">
    <span class="text-sm text-gray-500">Version 1.0.1</span>
    <h3 class="text-xl font-bold flex items-center">
      Hola, soy Lucy la araña
      <span class="text-5xl rotate-180">🕷️</span>
    </h3>
    <p>
      Soy Lucy, tu amigable araña del código. Mi trabajo es muy simple (y un
      poco pegajoso): me encargo de atrapar peticiones HTTP (bichos) en mi
      telaraña digital antes de que lleguen al servidor.
    </p>
    <strong>Mis objetivos son claros:</strong>
    <ul class="list-disc list-inside pl-4">
      <li>
        🎯 Interceptar peticiones
        <span class="text-purple-700">Fetch, Axios y XHR</span>.
      </li>
      <li>
        🕸️ Revisar si alguna coincide con las trampas (las reglas que
        configuras).
      </li>
      <li>
        🐞 Si encuentro un bicho que encaja... ¡zas! Lo atrapo y devuelvo una
        respuesta personalizada.
      </li>
      <li>🕶️ Si no, dejo que siga su camino como si nada hubiera pasado.</li>
    </ul>
    <p>
      Y sí, puedes hablarme con configuraciones —soy una araña moderna,
      ¡entiendo <span class="text-yellow-700">JavaScript</span>!
    </p>
  </div>
  <hr class="border-purple-800" />
  <div id="create-edit">
    <h4 class="text-lg font-bold flex items-center">
      🧵 Registrar una trampa en la telaraña
    </h4>
    <p>
      Cuando quieras enseñarme a atrapar un bicho, sólo tienes que crear la
      regla en mi formulario de
      <strong class="text-purple-700">Nuevo/Editar</strong>. Haré una telaraña
      para él.
    </p>
    <strong>Campos:</strong>
    <ul class="list-disc list-inside pl-4">
      <li>
        📝 Nombre
        <br />
        Así recordamos qué bicho queremos atrapar.
      </li>
      <li>
        🌐 Sitio web
        <br />
        La URL del sitio web donde queremos atrapar el bicho. No queremos enredarnos
        en lugar indebidos.
        <br />
        Por defecto lo llenaré con la URL de la pestaña actual. Sólo me tomare el
        dominio base.
      </li>
      <li>
        🐞 URL
        <br />
        Aquí me dices qué URL debo vigilar
        <br />
        Ej: https://api.ejemplo.com/api/users
        <br />
        Si quieres capturar una URL con parámetros, puedes usar
        <strong>{'{id}'}</strong> para indicar donde van los valores con números
        dinámicos.
        <br />
        Ej: https://api.ejemplo.com/api/users/{'{id}'}
      </li>
      <li>
        📬 Método HTTP <br />
        ¿Qué tipo de petición debo atrapar?
        <br />Puedes elegir entre:
        <strong class="text-purple-700">GET, POST, PUT, DELETE, PATCH</strong>
      </li>
      <li>
        🎯 Código de Respuesta
        <br />
        ¿Qué status HTTP debo devolver si lo atrapo?
        <br />
        Puedes poner,
        <strong class="text-purple-700">200, 404, 500</strong>, etc. Si pones un
        código de error (4xx o 5xx), haré lo posible para devolverlo como un
        error.
      </li>
      <li>
        🪡 JSON de Respuesta (opcional)
        <br />
        Si quieres que devuelva una respuesta personalizada, escríbela aquí.
        <br />
        Por ejemplo:
        <pre>
<!-- {
"data": {
"id": 1,
"name": "Lucy",
"job": "HTTP eater"
}
} -->
          </pre>
      </li>
    </ul>
    <p>
      Cuando termines, tendrás tu regla listada en la telaraña. Al crearla
      estará desactivada por defecto. Sólo buscala en la lista, revisa que todo
      esté bien y activala.
    </p>
  </div>
  <hr class="border-purple-800" />
  <div id="web">
    <h4 class="text-lg font-bold flex items-center">
      🕸️ Mi Telaraña: donde guardo tus reglas trampa para cazar
    </h4>
    <p>
      Aquí es donde conservo todas las trampas que se han tejido. Puedes verlos
      en la pestaña
      <strong class="text-purple-700">Telaraña</strong>. Mira cómo leerla:
    </p>
    <p>🐞 Cada fila representa una regla para capturar bichos</p>
    <ul class="list-disc list-inside pl-4">
      <li>
        Nombre de la regla
        <br />
      </li>
      <li>Sitio web donde queremos atrapar la petición.</li>
      <li>Método y código. Ej: 🦋GET-200</li>
      <li>URL: Es la URL exacta (o con comodines) que estoy vigilando.</li>
      <li>
        Respuesta simulada
        <strong class="text-purple-700">Haz clic en la url para verla</strong>
      </li>
    </ul>
    <p>🛠️ Acciones por regla</p>
    <ul>
      <li>
        🔵 Editar: Modificamos las reglas de la trampa. <br />
        Cada vez actualices una regla, se desactivará. Revisa que todo esté bien
        y activala.
      </li>
      <li>🟥 Borrar: Lo elimino de la telaraña (sin piedad).</li>
      <li>🟢 Liberar: Dejo pasar la petición como si no existiera el bicho.</li>
      <li>⚫ Capturar: Lo reactivo para que vuelva a atrapar peticiones.</li>
    </ul>
    <br />
    <strong class="text-lg font-bold flex items-center">
      Capturar y Liberar bichos
    </strong>
    <p>Hay dos botones especiales para cada trampa en la telaraña:</p>
    <p>
      🕸️ Capturar
      <br />
      Cuando haces clic en
      <button class="px-2 py-1 text-white rounded-md bg-gray-700">
        Capturar
      </button>
      , activo la trampa. Eso significa:
    </p>
    <ul class="list-disc list-inside pl-4">
      <li>Cualquier petición HTTP que coincida será capturada.</li>
      <li>
        La respuesta falsa (el JSON que configuraste) será devuelta
        automáticamente.
      </li>
      <li>
        <strong class="text-purple-700"
          >⚠️ Importante: La petición nunca llegará al servidor real. Me la como
          antes 😋. Por lo tanto no la verás en la información de red del
          navegador
        </strong>
      </li>
    </ul>
    <p>👉 Verás el botón cambiar a Liberar para mostrar que está activa.</p>
    <p>
      ✋ Liberar
      <br />
      Al hacer clic en
      <button class="px-2 py-1 text-white rounded-md bg-green-700">
        Liberar
      </button>
      , Me desenredo un poquito:
    </p>
    <ul class="list-disc list-inside pl-4">
      <li>La trampa se desactiva.</li>
      <li>
        Me tapo mis 8 ojos y hago como que no vi nada. Las peticiones siguen su
        camino directo al servidor, sin interrupciones.
      </li>
    </ul>
    <p>👉 El botón cambiará a Capturar de nuevo.</p>
    <p>
      🧠 Consejo:
      <br />
      Puedes activar o desactivar trampas cuando quieras, sin necesidad de recargar
      la página. ¡Rápido y limpio!
      <br />
      Pero si sientes que algo no funciona bien, puedes recargar manualmente.
    </p>
    <strong> 🧹 Limpieza automática </strong>
    <p>
      En algunos casos requiero,
      <strong class="text-purple-700"
        >sacudir la telaraña y recargar la página</strong
      >. ¿Por qué? Para asegurarme de que no quede ningún hilo colgando, que
      pueda alterar el comportamiento del sitio web.
    </p>
    <p>
      Así que si ves que de pronto la página se recarga... no te asustes:
      <strong>¡fui yo!</strong> Me aseguré de dejar el entorno tan limpio como mi
      código.
    </p>
  </div>
  <hr class="border-purple-800" />
  <div id="requests-spies">
    <h4 class="text-lg font-bold flex items-center">🕵️‍♀️ Espiar peticiones</h4>
    <p>
      ¿No recuerdas los detalles de la trampa que vas a crear?
      <br />
      Puedo espiar las peticiones recientes y mostrarlas en la pestaña
      <strong class="text-purple-700">Espiar peticiones</strong>.
    </p>
    <p>
      Haz clic en
      <button class="px-2 py-1 text-white rounded-md bg-green-700">
        Crear trampa
      </button>
      y te llevaré directo al formulario con los datos importantes ya listos.
    </p>
    <p>Ajusta lo que necesites y guarda la trampa. ¡Seguimos con la caza!</p>
    <p>La lista es temporal y sólo muestra las peticiones más recientes</p>
  </div>
  <hr class="border-purple-800" />
  <div id="options">
    <h4 class="text-lg font-bold flex items-center">
      🧰 Opciones: Herramientas de telaraña
    </h4>
    <p>
      Aquí en mi rincón de la pestaña
      <strong class="text-purple-700">Opciones</strong>, te dejo hilos mágicos
      para mover las reglas dentro y fuera de mi telaraña:
    </p>
    <ul class="list-disc list-inside pl-4">
      <li>
        📤 Exportar reglas
        <br />
        Con este botón envuelvo todos las reglas tejidas en la telaraña y las empaco
        en un archivo JSON. Así puedes guardarlas, compartirlas o llevártelas de
        paseo por otros navegadores. 🐞📦
      </li>
      <li>
        📥 Importar reglas <br />
        ¿Tienes hilos de reglas de otra telaraña? Dale clic a este botón y suéltalas
        aquí. las ordeno y las dejo listas para que vuelvan a hacer su magia ✨
      </li>
    </ul>
    <p>
      Tanto el exportar como el importar deben ir en un archivo JSON con la
      siguiente estructura:
    </p>
    <pre>
<!-- [
{
"name": "Intercept de usuario",
"url": "https://api.ejemplo.com/usuario/{id}",
"method": "GET",
"statusCode": 200,
"webSite": "https://ejemplo.com",
"response": {
"id": 1,
"nombre": "Lucy"
}
},
...
] -->
      </pre>
    <strong class="text-purple-700"
      >⚠️ Importante: cuando importes, tus reglas actuales no se perderán. Pero
      por seguridad, todas se desactivarán. Revisa que todo esté bien y activa
      las que necesites.
    </strong>
  </div>
  <hr class="border-purple-800" />
  <div id="extension">
    <h4 class="text-lg font-bold flex items-center">
      📎 Indicador en el ícono de la extensión
    </h4>
    <p>
      ¿Ves ese con un número junto al ícono de la extensión? 🕸️ Ese soy yo,
      Lucy, mostrándote cuántas trampas tengo activas.
    </p>
    <img
      src={indicator}
      alt="Indicador de trampas activas en el ícono de Lucy"
    />
    <p>El número indica cuántas reglas están vigilando URLs ahora mismo.</p>
    <ul class="list-disc list-inside pl-4">
      <li>🔢 Si hay trampas activas, te muestro cuántas.</li>
      <li>🌑 Si no hay ninguna, muestro 0 y en oscuro.</li>
    </ul>
    <p>Así puedes ver de un vistazo si estoy en modo caza... o de siesta 💤.</p>
    <h5 class="font-bold flex items-center">
      ✨ Parpadeo del ícono: ¡caza exitosa!
    </h5>
    <p>
      Me encanta compartir la emoción cuando una caza sale bien. Por eso, el
      ícono junto a la extensión parpadeará cada vez que atrape un bicho en
      forma de petición HTTP.
    </p>
    <p>
      Este destello fugaz es mi forma de aplaudir mi propia puntería. Si lo ves
      brillar, sabés que alguna trampa se activó y devoré una petición antes de
      que llegara al servidor.
    </p>
    <p>
      🧠 Consejo de Lucy: Si el ícono no parpadea, probablemente no haya ningún
      bicho activo… o me estoy tomando un descanso 💤.
    </p>
  </div>
  <hr class="border-purple-800" />
  <p>
    Gracias por confiar en Lucy. Estamos abiertos a cualquier sugerencia que
    quieras compartir.
  </p>
  <p>Hecho con ❤️ por Diego López.</p>
  <p>— “Y vigilado por mí, claro 🕷️” —Lucy</p>
</div>
