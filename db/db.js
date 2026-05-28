import"dotenv/config"; //variables de entorno para la conexion para la base de datos
import{createClient} from "@supabase/supabase-js"; //Importar la libreria

//crear la conexxion de la bae de datos ytilizando las variables de entorno
const superbaseUrl = process.env.SUPERBASE_URL;
const superbaseKey = process.env.SUPERBASE_KEY;

//Verificar que las variables de entorno se hayan cargado correctamente

if(!superbaseUrl || !superbaseKey){
    console.error("❌ Error: Las variables de entorno SUPERBASE_URL y SUPERBASE_KEY no se encuentran cargadas correctamente");
    process.exit(1);
}

//conexion a la base de datos supebase
export const supabase = createClient(superbaseUrl, superbaseKey);

export const conectaDB=()=>{
    console.log("✅ Conexion a la base de datos de supabase establecida correctamente.")
};