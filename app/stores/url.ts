import { defineStore } from "pinia";

export const useUrlStore = defineStore('url', {

	state: ()=> ({
		url: 'http://localhost:5000/api',
		url_socket: 'http://localhost:5000'
	})

})
