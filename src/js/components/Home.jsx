import { useState } from "react";

const Home = () => {

	const [color, setColor] = useState("rojo")
	const [nuevaLuz, setNuevaLuz] = useState(false)

	const cambiarColor = () => {
		switch (color) {
			case 'amarillo': setColor('verde'); break;
			case 'azul': setColor('rojo'); break
			case 'verde': nuevaLuz? setColor('azul') : setColor('rojo'); break;
			default: setColor('amarillo'); break;
		}
	}

	return (
		<div className="d-flex flex-column  align-items-center w-100 h-100">
			<div className="soporte-semaforo"></div>
			<div className="semaforo bg-black rounded-5 d-flex flex-column justify-content-center align-items-center gap-3">
				<div onClick={() => setColor('rojo')} className={`luz ${color === 'rojo' ? 'luz-encendida' : 'luz-apagada'} bg-danger`} ></div>
				<div onClick={() => setColor('amarillo')} className={`luz ${color === 'amarillo' ? 'luz-encendida' : 'luz-apagada'} bg-warning`} ></div>
				<div onClick={() => setColor('verde')} className={`luz ${color === 'verde' ? 'luz-encendida' : 'luz-apagada'} bg-success`} ></div>
				{nuevaLuz && <div onClick={() => setColor('azul')} className={`luz bg-primary ${color === 'azul' ? 'luz-encendida' : 'luz-apagada'}`}></div>}
			</div>
			<div className=" mt-3 d-flex gap-3">
				<button className="btn btn-danger" onClick={() => cambiarColor()}>Cambiar Color</button>
				<button className="btn btn-primary" onClick={() => setNuevaLuz(!nuevaLuz)}>Luz Adicional</button>
			</div>
		</div>
	);
};

export default Home;