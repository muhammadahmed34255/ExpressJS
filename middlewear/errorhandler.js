


const errorHandler = (error, req, res, next) => {
    console.error(error);

    res.status(500).errorjson({
        message: error.message || "Something Went Wrong"
    });
}

export default errorHandler;