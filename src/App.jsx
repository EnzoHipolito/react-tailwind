import './App.css'
import { principal } from './script.js'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div>
      <div className='bg-gray-100 p-10 m-auto mt-10 max-w-3xl rounded-4xl shadow-[0_0_5px_1px_#999999]'>
      <div id='Calculos' className='flex justify-center gap-32'>
        <div id='Garrafa' className='text-center'>
        <strong><h1 className='text-3xl text-center'>Garrafa</h1></strong><br />
          <label htmlFor="">Digite o Raio</label><br />
          <input type="text" id='raio' className='outline-1 p-0.5 outline-solid rounded-md focus:outline-blue-500 hover:shadow-[0_0_0_3px_#999999]' placeholder='Raio'/><br /><br />
          <label htmlFor="alturaCil">Digite o altura do Cilindro</label><br />
          <input type="text" id='alturaCil' className='outline-1 p-0.5 outline-solid rounded-md focus:outline-blue-500 hover:shadow-[0_0_0_3px_#999999]' placeholder='Altura'/><br /><br />
        </div>
        <div id='Barril' className='text-center'>
        <strong><h1 className='text-3xl text-center'>Barril</h1></strong><br />
          <label htmlFor="">Digite o Diametro Maior</label><br />
          <input type="text" id='diametroMaior' className='outline-1 p-0.5 outline-solid rounded-md focus:outline-blue-500 hover:shadow-[0_0_0_3px_#999999]' placeholder='Diametro Maior'/><br /><br />
          <label htmlFor="">Digite o Diametro Menor</label><br />
          <input type="text" id='diametroMenor' className='outline-1 p-0.5 outline-solid rounded-md focus:outline-blue-500 hover:shadow-[0_0_0_3px_#999999]' placeholder='Diametro Menor'/><br /><br />
          <label htmlFor="">Digite a Altura do Barril</label><br />
          <input type="text" id='alturaBarril' className='outline-1 p-0.5 outline-solid rounded-md focus:outline-blue-500 hover:shadow-[0_0_0_3px_#999999]' placeholder='Altura'/><br /><br />
        </div>
      </div>
        <div className='text-center'>
          <button onClick={principal} id='btn' className="border w-[100px] h-10 rounded-2xl duration-300 cursor-pointer bg-[#f3f7fe] text-[#3b82f6] hover:bg-[#3b82f6] hover:text-white hover:shadow-[0_0_0_5px_#3b83f65f]">Calcular</button>
          <div id="res" className='h-20 mt-5 rounded-[10px] bg-gray-900 text-white text-left flex justify-center items-center'></div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default App
