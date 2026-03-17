import {defineHandler, HTTPError} from "nitro";

export default defineHandler((event) => {
    throw new HTTPError({
        status: 401,
        message: 'hello world',
    });
});
