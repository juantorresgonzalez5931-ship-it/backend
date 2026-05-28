// importamos los modelos del usuario
import { FacturaModel,crearFactura,actualizarFactura,eliminarFactura } from "../models/factura.js";

// obtenemos todos las facturas
export const factura=async(req,res)=>{
    const{data,error}=await FacturaModel.obtenerTodos();
    if(error){
        return res.status(500).json({error:"Error al obtener la factura"});
    }
    return res.status(200).json({data});
};

// crear un nuevo usuario
export const crearfactura=async(req,res)=>{
    const{id_factura, usuario,  descripcion, total, id_pedido}=req.body; 

    //validar los datos
    if(!id_factura || !factura || !descripcion || !total || !id_pedido){
        return res.status(400).json({error:"Faltan datos requeridos"});
    }
try {
    //llamamos la funcion del modelo para crear el usuario
    const{data,error}=await crearfactura(id_factura, usuario,  descripcion, total, id_pedido);
    if(error){
        return res.status(500).json({error:"Error al crear la factura"});
    }
    return res.status(201).json({
        message:"Factura creada correctamente",
        factura:data[0]
    });
}catch (error) {
    return res.status(500).json({message:"Error del servidor",error:error.message});
}
};
// actualizar un usuario
export const actualizarfactura=async(req,res)=>{
    const{id}=req.params;
    const{id_factura, usuario,  descripcion, total, id_pedido}=req.body;   

    
    if (!id_factura || !factura || !descripcion || !total || !id_pedido) {
        return res.status(400).json({ error: "Faltan datos requeridos" });
    }

    try {
        const { data, error } = await actualizarfactura(id_factura, usuario,  descripcion, total, id_pedido);
        if (error) {
            return res.status(500).json({ error: "Error al actualizar factura" });
        }
        if (!data) {
            return res.status(404).json({ error: "facturado no encontrado" });
        }
        return res.status(200).json({
            message: "facturado actualizado correctamente",
            factura: data  // ✅ .single() retorna objeto, no array
        });
    } catch (error) {
        return res.status(500).json({ error: "Error del servidor", detalle: error.message });
    }
};


// eliminar una factura   
export const eliminarfactura=async(req,res)=>{
    const{id}=req.params;
    try {
        const{data,error}=await eliminarfactura(id);
    if(error){
        return res.status(400).json({error:"Error al eliminar la factura"});
    }
    //si el dato no tiene datos vacios
    if(!data){
        return res.status(404).json({error:"Factura no encontrada"});
    }
    return res.status(200).json({
        message:"Factura eliminada correctamente",
        factura:data[0]
    });
    } catch (error) {
        return res.status(500).json({error:"Error del servidor", error:error.message});
    }
};