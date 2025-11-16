import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FaStar } from "react-icons/fa";



const Moviedetails = () => {
    const{id}=useParams()
    console.log(id);
    const [data,setData]=useState({})

    useEffect(()=>{
        const fetchdata=async()=>{
            let response=await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=a5ef1268`)
            setData(response.data);
            console.log(response);
        }
        fetchdata()
    },[id])
    console.log(data);
    

  return (
    <div className='min-h-screen bg-gray text-white flex items-center justify-center p-6'>

       {data &&(
        <div className='max-w-5xl w-full bg-black rounded-lg shadow-lg overflow-auto flex flex-col md:flex-row'>
          <div className='md:w-1/3'>
            <img src={data.Poster} alt={data.Title} className='w-full h-full object-cover'/>
          </div>
          <div className='md:w-2/3 p-6 flex flex-col justify-center'>
              <h1 className='text-5xl font-bold text-white mb-4'>{data.Title}</h1>
              

              <div className="flex text-gray-200 mb-7 gap-x-8 text-base">
                  <span>
                    <span className="font-semibold text-yellow-300">.</span> {data.Year}
                  </span>
                  <span>
                    <span className="font-semibold text-yellow-300">.</span> {data.Runtime}
                  </span>
                  <span>
                    <span className="font-semibold text-yellow-300">.</span> {data.Type}
                  </span>
                  <span>
                    <span className="font-semibold text-yellow-300">.</span> {data.Genre}
                  </span>
              </div>

              <p className="text-gray-300 mb-2">
                <span className="font-semibold text-yellow-300">Country:</span>{' '}
                {data.Country}
              </p>
              <p className="text-gray-300 mb-2">
                <span className="font-semibold text-yellow-300">Director:</span>{' '}
                {data.Director}
              </p>
              <p className="text-gray-300 mb-2">
                <span className="font-semibold text-yellow-300">Actors:</span>{' '}
                {data.Actors}
              </p>
              <p className="text-gray-300 mb-4">
                <span className="font-semibold text-yellow-300">Plot:</span>{' '}
                {data.Plot}
              </p>
              <p className="text-gray-300 mb-2">
                <span className="font-semibold text-yellow-300">Languages:</span>{' '}
                {data.Language}
              </p>
              <div className="flex items-center mb-2">
                <span className="text-yellow-300 font-semibold mr-2"></span>
                <FaStar className="text-yellow-400 mr-1" />
                <span className="text-white text-lg font-bold">
                  {data.imdbRating} / 10
                </span>
                <span className="text-gray-400 ml-3 text-sm">
                  ({data.imdbVotes} votes)
                </span>
              </div>

          </div>
        </div>
       )} 
       
    </div>
  )
}

export default Moviedetails