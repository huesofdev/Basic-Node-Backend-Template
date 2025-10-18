import { StatusCodes } from "http-status-codes"

export const info =  (req, res) => {
    return res.status(StatusCodes.OK).json({
        success: true,
        message:  'Api v1 is live for now',
        error: {},
        data: {},
    })
}

