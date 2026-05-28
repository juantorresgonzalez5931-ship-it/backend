//Importamos la conexion a la base de datos
import { supabase } from "../db/db.js";

//obtener  todos las facturas
export const FacturaModel={
    obtenerTodos: async()=>{
        const {data,error}=await supabase
        .from("factura")
        .select("*")
        return{data,error};
    }
};

//crear un nueva factura
export const crearFactura = async(id_factura, usuario,  descripcion, total, id_pedido)=>{
    const{data,error}=await supabase
    .from("factura")
    .insert({id_factura, usuario,  descripcion, total, id_pedido})
    .select("*")
    .single();
    return{data,error};
};

//actualizar una factura

export const actualizarFactura = async(id_factura, usuario,  descripcion, total, id_pedido)=>{
    const{data,error}= await supabase
    .from("factura")
    .update({id_factura, usuario,  descripcion, total, id_pedido})
    .eq("id",id)
    .select("*")
    .single();
    return{data,error};   
};


//eliminar una factura
export const eliminarFactura = async(id)=>{
    const{data,error}= await supabase
    .from("factura")
    .delete()
    .eq("id",id)
    .select("*")
    .single();
    return{data,error};
};