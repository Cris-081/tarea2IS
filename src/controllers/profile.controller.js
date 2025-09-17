import { handleSuccess, handleErrorClient, handleErrorServer } from "../Handlers/responseHandlers.js";
import { updateUser, deleteUser } from "../services/user.service.js";


export function getPublicProfile(req, res) {
  handleSuccess(res, 200, "Perfil público obtenido exitosamente", {
    message: "¡Hola! Este es un perfil público. Cualquiera puede verlo.",
  });
}


export function getPrivateProfile(req, res) {
  const user = req.user;
  handleSuccess(res, 200, "Perfil privado obtenido exitosamente", {
    message: `¡Hola, ${user.email}! Este es tu perfil privado.`,
    userData: user,
  });
}



export async function updateProfile(req, res) {
  try {
    const id = req.user.sub; 
    const changes = req.body;

    if (!changes || Object.keys(changes).length === 0) {
      return handleErrorClient(res, 400, "Datos para actualizar son requeridos");
    }

  
    const allowedChanges = {};
    if (changes.email) allowedChanges.email = changes.email;
    if (changes.password) allowedChanges.password = changes.password;

    const updatedUser = await updateUser(id, allowedChanges);
    delete updatedUser.password;

    handleSuccess(res, 200, "Perfil actualizado exitosamente", updatedUser);
  } catch (error) {
    handleErrorServer(res, 500, "Error al actualizar perfil", error.message);
  }
}

// eliminar
export async function deleteProfile(req, res) {
  try {
    const id = req.user.sub; // el id
    await deleteUser(id);

    handleSuccess(res, 200, "Perfil eliminado exitosamente", { id });
  } catch (error) {
    handleErrorServer(res, 500, "Error al eliminar perfil", error.message);
  }
}

