//------Importación de módulos----
import gulp from 'gulp'; //Gulp para...
import * as dartSass from 'sass'; //DartSas para
import gulpSass from 'gulp-sass';
import cleanCSS from 'gulp-clean-css'
import rename from 'gulp-rename';
import teser from 'gulp-terser';

//Inicialización de gulp-sass con Dart Sass
const sass = gulpSass(dartSass);

//Definimos las rutas
const rutas = {
    scssOrigin : 'src/scss/**/*.scss',
    cssDest: 'public/styles',
    jsOrigin: 'src/js/**/*.js',
    jsDest: 'public/js'
};

//Tarea para compilar y minimizar scss

export function css(){
    return gulp
    .src(rutas.scssOrigin) //Definimos la ruta donde se encuentra el scss
    .pipe(sass().on('error', sass.logError)) //Compilamos el sass y definimos que si ocurre un error lo muestre en consola
    .pipe(cleanCSS()) //Reducimos el tamaño del css
    .pipe(rename({suffix: '.min'})) //renombra con min
    .pipe(gulp.dest(rutas.cssDest));
}


//Tarea para compilar y minimizar 
export function js(){
    return gulp.src(rutas.jsOrigin)
    .pipe(teser())
    .pipe(gulp.dest(rutas.jsDest));
}


//Tarea para observar cambios y ejecutar compilador automaticamente

export function dev(){
    gulp.watch(rutas.scssOrigin, css);
    gulp.watch(rutas.jsOrigin, js);
}