export const sendSuccess = (res, data, message = "Success", status = 200) => {
    const response = {
        success: true,
        data,
        message,
    };
    return res.status(status).json(response);
}

export const sendError = (res, error = null, message = "Error", status = 500) => {
    const response = {
        success: false,
        error,
        message,
    };
    return res.status(status).json(response);
}