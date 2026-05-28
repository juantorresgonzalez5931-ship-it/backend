//Importamos la conexion a la base de datos
import { supabase } from "../db/db.js";

//obtener  todos los usuarios
export const pedidoModel={
    obtenerTodos: async()=>{
        const {data,error}=await supabase
        .from("pedidos")
        .select("*")
        return{data,error};
    }
};

//crear un nuevo pedido
export const crearPedido = async(id,descripcion,cantidad,total,usuarios_id, fecha_pedido)=>{
    const{data,error}=await supabase
    .from("pedidos")
    .insert({id,descripcion,cantidad,total,usuarios_id, fecha_pedido})
    .select("*")
    .single();
    return{data,error};
};

//actualizar un usuario

export const actualizarPedido = async(id,descripcion,cantidad,total,usuarios_id, fecha_pedido)=>{
    const{data,error}= await supabase
    .from("pedidos")
    .update({id,descripcion,cantidad,total,usuarios_id, fecha_pedido})
    .eq("id",id)
    .select("*")
    .single();
    return{data,error};   
};


//eliminar un usuario
export const eliminarPedido = async(id)=>{
    const{data,error}= await supabase
    .from("pedidos")
    .delete()
    .eq("id",id)
    .select("*")
    .single();
    return{data,error};
};