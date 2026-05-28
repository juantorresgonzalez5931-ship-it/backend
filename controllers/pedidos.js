// importamos los modelos del usuario
import { pedidoModel,crearPedido,actualizarPedido,eliminarPedido } from "../models/pedido.js";

// obtenemos todos los usuarios
export const pedidos=async(req,res)=>{
    const{data,error}=await pedidoModel.obtenerTodos();
    if(error){
        return res.status(500).json({error:"Error al obtener los usuarios"});
    }
    return res.status(200).json({data});
};

// crear un nuevo usuario
export const crearpedidos=async(req,res)=>{
    const{id,descripcion,cantidad,total,usuarios_id, fecha_pedido}=req.body; 

    //validar los datos
    if(!id || !descripcion || !cantidad || !total || !usuarios_id || !fecha_pedido){
        return res.status(400).json({error:"Faltan datos requeridos"});
    }
try {
    //llamamos la funcion del modelo para crear el usuario
    const{data,error}=await crearpedidos(id,descripcion,cantidad,total,usuarios_id, fecha_pedido);
    if(error){
        return res.status(500).json({error:"Error al crear el usuario"});
    }
    return res.status(201).json({
        message:"Usuario creado correctamente",
        usuario:data[0]
    });
}catch (error) {
    return res.status(500).json({message:"Error del servidor",error:error.message});
}
};
// actualizar un usuario
export const actualizarpedidos=async(req,res)=>{
    const{id}=req.params;
    const{descripcion,cantidad,total,usuarios_id, fecha_pedido}=req.body;   

    
    if (!id || !descripcion || !cantidad || !total || !usuarios_id || !fecha_pedido) {
        return res.status(400).json({ error: "Faltan datos requeridos" });
    }

    try {
        const { data, error } = await actualizarpedidos(id,descripcion,cantidad,total,usuarios_id, fecha_pedido);
        if (error) {
            return res.status(500).json({ error: "Error al actualizar el usuario" });
        }
        if (!data) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }
        return res.status(200).json({
            message: "Usuario actualizado correctamente",
            usuario: data  // ✅ .single() retorna objeto, no array
        });
    } catch (error) {
        return res.status(500).json({ error: "Error del servidor", detalle: error.message });
    }
};


// eliminar un usuario
export const eliminarpedidos=async(req,res)=>{
    const{id}=req.params;
    try {
        const{data,error}=await eliminarpedidos(id);
    if(error){
        return res.status(400).json({error:"Error al eliminar el usuario"});
    }
    //si el dato no tiene datos vacios
    if(!data){
        return res.status(404).json({error:"Usuario no encontrado"});
    }
    return res.status(200).json({
        message:"Usuario eliminado correctamente",
        usuario:data[0]
    });
    } catch (error) {
        return res.status(500).json({error:"Error del servidor", error:error.message});
    }
};