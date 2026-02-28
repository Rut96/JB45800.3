import { errorExtractor } from "error-extractor";
import Swal from "sweetalert2";

class Notify {
    public success(message: string) {
        Swal.fire({
            title: message,
            icon: 'success',
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
        })
    }
    public error(err: any) {
        Swal.fire({
            title: errorExtractor.getMessage(err),
            icon: 'error',
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
        })
    }

}

export const notify = new Notify();