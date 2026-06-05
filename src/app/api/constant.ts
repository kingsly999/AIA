'use client'
import axios from 'axios';
 
   export const axiosPublic = axios.create({
        //baseURL: "http://localhost:4005/",
                 baseURL: "http://192.168.10.57:4005/",
        headers: {
          "Content-Type": "application/json",

        },
      });