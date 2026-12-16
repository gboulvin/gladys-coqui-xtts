# Coqui XTTS

Síntesis de voz local con clonación de voz, en su propia GPU.

## Instalación

1. Ejecute un servidor Coqui XTTS en su red, por ejemplo [xtts-api-server](https://github.com/daswer123/xtts-api-server) (se recomienda una GPU). Ponga la muestra de la voz a clonar en su carpeta de voces.
2. En Gladys, abra **Integraciones**, luego la tienda de integraciones externas, busque **Coqui XTTS** y haga clic en **Instalar**.

## Configuración

Abra la pestaña **Configuración** e indique la **URL del servidor** (p. ej. `http://192.168.1.20:8020`), la **Voz** (nombre de la voz clonada) y un **Idioma predeterminado**. El botón **Probar el servidor XTTS** comprueba la conexión y la voz.

## Uso

En la tarjeta **Voz** de la página Inteligencia artificial de Gladys, seleccione esta integración. Gladys hablará con ella: la acción de escena _reproducir una notificación_ y las respuestas del asistente de voz. Todo permanece en su red. Los textos se limitan a 2000 caracteres y el clip a 5 MB.

Esta integración no tiene dispositivos, disparadores de escena ni widgets: solo aporta la voz.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad Gladys](https://community.gladysassistant.com) o abra una issue en el [repositorio de GitHub](https://github.com/gboulvin/gladys-coqui-xtts/issues).
