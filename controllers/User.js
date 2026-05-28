// importamos los modelos del usuario
import { UserModel,crearUsuario,actualizarUsuario,eliminarUsuario } from "../models/User.js";

// obtenemos todos los usuarios
export const usuarios=async(req,res)=>{
    const{data,error}=await UserModel.obtenerTodos();
    if(error){
        return res.status(500).json({error:"Error al obtener los usuarios"});
    }
    return res.status(200).json({data});
};

// crear un nuevo usuario
export const crearUsuarios=async(req,res)=>{
    const{nombre,email,rol}=req.body; 

    //validar los datos
    if(!nombre || !email || !rol){
        return res.status(400).json({error:"Faltan datos requeridos"});
    }
try {
    //llamamos la funcion del modelo para crear el usuario
    const{data,error}=await crearUsuario(nombre,email,rol);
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
export const actualizarUsuarios=async(req,res)=>{
    const{id}=req.params;
    const{nombre,email,rol}=req.body;   

    
    if (!nombre || !email || !rol) {
        return res.status(400).json({ error: "Faltan datos requeridos" });
    }

    try {
        const { data, error } = await actualizarUsuario(id, nombre, email, rol);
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
export const eliminarUsuarios=async(req,res)=>{
    const{id}=req.params;
    try {
        const{data,error}=await eliminarUsuario(id);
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