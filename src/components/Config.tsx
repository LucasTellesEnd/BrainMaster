interface ConfigProps {
  setType: (type: string) => void ;
  onSelect: () => void ;
}

export function Config({setType, onSelect}: ConfigProps) {

  const setTypeGeral = () => {setType('geral'); onSelect()};
  const setTypeBiologia = () => {setType('biologia'); onSelect()};
  const setTypeFisica = () => {setType('fisica'); onSelect()};
  const setTypeQuimica = () => {setType('quimica'); onSelect()};
  const setTypeHistoria = () => {setType('historia'); onSelect()};
  
  return <div className="bg-white rounded-xl shadow-xl p-8 text-center animate-fadeIn">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Configurações</h1>
      <p className="text-xl text-gray-600 mb-6">
        Escolha o tema das questões
      </p>
      <div className="grid grid-rows-2 gap-3">
        <div className='grid grid-cols-3 gap-3'>
          <button onClick={setTypeGeral} className="text-center px-8 py-4 bg-gray-100 border border-gray-300 text-gray-700 rounded-lg text-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg">
            Gerais
          </button>
          <button onClick={setTypeBiologia} className="text-center px-8 py-4 bg-gray-100 border border-gray-300 text-gray-700 rounded-lg text-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg">
            Biologia
          </button>

          <button onClick={setTypeFisica} className="text-center px-8 py-4 bg-gray-100 border border-gray-300 text-gray-700 rounded-lg text-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg">
            Fisica
          </button>
        </div>

        <div className='grid grid-cols-3 gap-3'>
          <button onClick={setTypeQuimica} className="text-center px-8 py-4 bg-gray-100 border border-gray-300 text-gray-700 rounded-lg text-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg">
            Quimica
          </button>
          <button onClick={setTypeHistoria} className="text-center px-8 py-4 bg-gray-100 border border-gray-300 text-gray-700 rounded-lg text-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg">
            Historia
          </button>
        </div>
      </div>
    </div>;
}