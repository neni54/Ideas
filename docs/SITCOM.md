# SIDEYE · Dirección "sitcom": THE GANG y SIDEYE STORIES

SIDEYE tiene ahora su propio universo: seis amigos en Nueva York y tú, el nuevo del edificio.
Tono de comedia adulta de grupo (humor cotidiano, lógica llevada al extremo, sarcasmo, malentendidos).
Todo el contenido es original: no hay personajes, diálogos, escenas, chistes, lugares ni títulos de ninguna serie.
La prueba `npm run test:gang` lo comprueba con una lista de nombres y frases célebres prohibidos.

## El grupo (`src/data/cast.ts`)

| Personaje | Oficio | Cómo habla |
|-----------|--------|------------|
| MIA | Profesora de preescolar | Dulce en la forma, sarcástica con los adultos; su trabajo como zona de guerra |
| JAKE | Músico y profesor de guitarra | Entusiasta y caótico; justifica lo injustificable |
| SARAH | Médica de urgencias | Frases cortas, sin adornos, ironía seca |
| ALEX | Ingeniero de ciberseguridad | Literal, preciso, con datos; humor seco inesperado |
| EMMA | Periodista | Curiosa, sociable; todo es una exclusiva |
| DANIEL | Cocinero | Competitivo, orgulloso; la comida es algo personal |

Relaciones fijas: Jake y Alex comparten piso; Mia y Emma comparten piso (y un gato); Daniel tiene restaurante.

## Dónde aparece

| Sección | Qué ha cambiado |
|---------|-----------------|
| Lecciones, What does it really mean, Catch the Sarcasm, Literal vs Natural, What Would You Say, Context Detective, Complete, Phrase Battle, Quick Fire, Memory | Las 125 frases tienen una situación nueva con el grupo (`src/data/sitcom.ts`) y, en What Would You Say y Complete, quien te habla tiene nombre, avatar y oficio. El inglés que se enseña no cambia: progreso y repasos intactos. |
| The Unexpected Twist | 41 escenas (5 nuevas con el grupo); 30 protagonizadas por el grupo; avatares en el guion; inglés americano. |
| Voice Acting | Cada frase la dice un personaje y cada interpretación tiene su momento («Esta vez: …»). |
| THE DAILY LINE | 60 frases (20 nuevas), todas firmadas por un personaje. Proporción 4·3·2·1 mantenida (24·18·12·6). |
| SIDEYE STORIES (nuevo) | 18 episodios: 6 tipos × 3 niveles de lectura. Inglés primero, español al tocar, expresiones clave y una pregunta sobre el significado real. «Tonight on SIDEYE» en Hoy. |

## SIDEYE STORIES (`src/data/stories.ts`)

- Tipos: Dating, Friends, Work, Awkward, Sarcasm, Everyday (los mismos seis mundos que The Unexpected Twist).
- Niveles de lectura: Easy (niveles 1–2), Intermediate (3), Advanced (4–5). Se recomienda el que corresponde a tu nivel de inglés.
- No dan XP ni tokens y no cuentan para el bloqueo de 3 fallos: solo se marcan como vistos (`sideye-stories-v1` en el dispositivo).
- Añadir un episodio: añade un objeto a `STORIES`. Nada más.

## Lo que no se ha tocado

Sistema de progreso, niveles, estadísticas, SIDEYE TOKENS, EXTRA CHANCE, THE BADGE SHOP, colecciones,
bloqueo por 3 errores, favoritos, audio y PWA.

## Pruebas

- `npm run test:gang`: contenido (reparto, 125 situaciones, escenas, Voice Acting, Daily Line, Stories, originalidad, inglés americano).
- `bash tests/run-gang-tests.sh`: lo anterior + iPhone (Hoy, Stories, avatares en los juegos, persistencia, sin tocar XP/tokens/bloqueo).
