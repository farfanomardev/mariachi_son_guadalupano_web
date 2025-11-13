//---------------------- IMPORTACIÓN DE MÓDULOS ----------------------//
const { src, dest, watch, parallel, series } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const terser = require('gulp-terser');

// Manejo de archivos
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');
const glob = require('glob');

//---------------------- RUTAS ----------------------//
const rutas = {
    origen: {
        scss: 'src/scss/**/*.scss',
        js:   'src/js/**/*.js',
        img:  'src/img/**/*.{jpg,jpeg,png}'
    },
    destino: {
        scss: 'dist/styles',
        js:   'dist/js',
        img:  'dist/img'
    }
};

//---------------------- CSS ----------------------//
function css() {
    return src(rutas.origen.scss)
        .pipe(sass().on('error', sass.logError))
        .pipe(cleanCSS())
        .pipe(rename({ suffix: '.min' }))
        .pipe(dest(rutas.destino.scss));
}

//---------------------- JS ----------------------//
function js() {
    return src(rutas.origen.js)
        .pipe(terser())
        .pipe(dest(rutas.destino.js));
}

//---------------------- PROCESAR IMÁGENES (JPG → JPG, WEBP, AVIF) ----------------------//
async function imagenes() {
    const archivos = glob.sync(rutas.origen.img);

    for (const file of archivos) {
        const relativo = path.relative('src/img', path.dirname(file));
        const carpetaDestino = path.join(rutas.destino.img, relativo);

        if (!fs.existsSync(carpetaDestino)) {
            fs.mkdirSync(carpetaDestino, { recursive: true });
        }

        const nombre = path.basename(file, path.extname(file));

        const salidaJpg  = path.join(carpetaDestino, `${nombre}.jpg`);
        const salidaWebp = path.join(carpetaDestino, `${nombre}.webp`);
        const salidaAvif = path.join(carpetaDestino, `${nombre}.avif`);

        await Promise.all([
            sharp(file).jpeg({ quality: 80 }).toFile(salidaJpg),
            sharp(file).webp({ quality: 80 }).toFile(salidaWebp),
            sharp(file).avif({ quality: 60 }).toFile(salidaAvif)
        ]);

        console.log(`📸 Procesado: ${nombre}`);
    }

    console.log("✅ Conversión terminada.");
}

//---------------------- WATCHERS ----------------------//
function dev() {
    watch(rutas.origen.scss, css);
    watch(rutas.origen.js, js);
    // No procesamos imágenes aquí (es pesado y causa errores)
}

//---------------------- EXPORTACIONES ----------------------//
exports.css = css;
exports.js = js;
exports.imagenes = imagenes;
exports.dev = parallel(css, js, dev);

// Para ejecutar manualmente el procesamiento de imágenes:
// npm run img → gulp imagenes
exports.img = imagenes;