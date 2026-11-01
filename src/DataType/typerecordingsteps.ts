interface recordingStepsService {
  numberSteps: number;
  status: boolean;
  title: string;
  description: string;
}

const recordingStepsList: recordingStepsService[] = [
  {
    numberSteps: 1,
    status: true,
    title: "Услуги",
    description: "Выбирите работу из прайса",
  },
  {
    numberSteps: 2,
    status: false,
    title: "Автомобиль",
    description: "Марка, модель и год выпуска",
  },
  {
    numberSteps: 3,
    status: false,
    title: "Дата и время",
    description: "Свободное время в графике",
  },
  {
    numberSteps: 4,
    status: false,
    title: "Контакты",
    description: "Имя и телефон для связи",
  },
];

interface dataCar {
  id: string;
  title: string;
  model: dataModelCar[];
}

interface dataModelCar {
  id: string;
  carId: string;
  model: string;
  generation: generationCar[];
}

interface generationCar {
  id: string;
  modelId: string;
  generationNumber: number;
  createAt: number;
  discontinuationDate: number | null;
}
function getListModel(id : string) : dataModelCar[] | null{
  const model = listCar.find((item)=> item.id == id)
    return model ? model.model : null
}

function getListGeneration(modelId : string, carId : string) : generationCar[] | null{
  const model = getListModel(carId);
  const gen = model ? model.find((item)=> item.id == modelId) : null;
  return gen ? gen.generation : null
}

const listCar: dataCar[] = [
  {
    id: "car01",
    title: "Toyota",
    model: [
      {
        id: "mod01",
        carId: "car01",
        model: "Land Cruiser Prado (J150)",
        generation: [
          {
            id: "gen01",
            modelId: "mod01",
            generationNumber: 1, // 1-й рестайлинг
            createAt: 2013,
            discontinuationDate: 2017,
          },
          {
            id: "gen02",
            modelId: "mod01",
            generationNumber: 2, // 2-й рестайлинг
            createAt: 2017,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod02",
        carId: "car01",
        model: "Camry (XV50)",
        generation: [
          {
            id: "gen03",
            modelId: "mod02",
            generationNumber: 1,
            createAt: 2014,
            discontinuationDate: 2016,
          },
          {
            id: "gen04",
            modelId: "mod02",
            generationNumber: 2,
            createAt: 2016,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod03",
        carId: "car01",
        model: "Hilux (8th gen)",
        generation: [
          {
            id: "gen05",
            modelId: "mod03",
            generationNumber: 1,
            createAt: 2017,
            discontinuationDate: 2020,
          },
          {
            id: "gen06",
            modelId: "mod03",
            generationNumber: 2,
            createAt: 2020,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod04",
        carId: "car01",
        model: "Land Cruiser 200",
        generation: [
          {
            id: "gen07",
            modelId: "mod04",
            generationNumber: 1,
            createAt: 2012,
            discontinuationDate: 2015,
          },
          {
            id: "gen08",
            modelId: "mod04",
            generationNumber: 2,
            createAt: 2015,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod05",
        carId: "car01",
        model: "RAV4 (CA40)",
        generation: [
          {
            id: "gen09",
            modelId: "mod05",
            generationNumber: 1,
            createAt: 2015,
            discontinuationDate: 2017,
          },
          {
            id: "gen10",
            modelId: "mod05",
            generationNumber: 2,
            createAt: 2017,
            discontinuationDate: null,
          },
        ],
      },
    ],
  },
  {
    id: "car02",
    title: "BMW",
    model: [
      {
        id: "mod06",
        carId: "car02",
        model: "3 Series (G20)",
        generation: [
          {
            id: "gen11",
            modelId: "mod06",
            generationNumber: 1,
            createAt: 2022,
            discontinuationDate: 2024,
          },
          {
            id: "gen12",
            modelId: "mod06",
            generationNumber: 2,
            createAt: 2024,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod07",
        carId: "car02",
        model: "1 Series (F20)",
        generation: [
          {
            id: "gen13",
            modelId: "mod07",
            generationNumber: 1,
            createAt: 2015,
            discontinuationDate: 2017,
          },
          {
            id: "gen14",
            modelId: "mod07",
            generationNumber: 2,
            createAt: 2017,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod08",
        carId: "car02",
        model: "X5 (E70)",
        generation: [
          {
            id: "gen15",
            modelId: "mod08",
            generationNumber: 1,
            createAt: 2010,
            discontinuationDate: 2012,
          },
          {
            id: "gen16",
            modelId: "mod08",
            generationNumber: 2,
            createAt: 2012,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod09",
        carId: "car02",
        model: "2 Series Gran Coupe (F44)",
        generation: [
          {
            id: "gen17",
            modelId: "mod09",
            generationNumber: 1,
            createAt: 2023,
            discontinuationDate: 2025,
          },
          {
            id: "gen18",
            modelId: "mod09",
            generationNumber: 2,
            createAt: 2025,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod10",
        carId: "car02",
        model: "i3 (I01)",
        generation: [
          {
            id: "gen19",
            modelId: "mod10",
            generationNumber: 1,
            createAt: 2016,
            discontinuationDate: 2017,
          },
          {
            id: "gen20",
            modelId: "mod10",
            generationNumber: 2,
            createAt: 2017,
            discontinuationDate: null,
          },
        ],
      },
    ],
  },
  {
    id: "car03",
    title: "Hyundai",
    model: [
      {
        id: "mod11",
        carId: "car03",
        model: "Solaris (1st gen)",
        generation: [
          {
            id: "gen21",
            modelId: "mod11",
            generationNumber: 1,
            createAt: 2013,
            discontinuationDate: 2014,
          },
          {
            id: "gen22",
            modelId: "mod11",
            generationNumber: 2,
            createAt: 2014,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod12",
        carId: "car03",
        model: "Elantra (AD)",
        generation: [
          {
            id: "gen23",
            modelId: "mod12",
            generationNumber: 1,
            createAt: 2018,
            discontinuationDate: 2020,
          },
          {
            id: "gen24",
            modelId: "mod12",
            generationNumber: 2,
            createAt: 2020,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod13",
        carId: "car03",
        model: "Santa Fe (DM)",
        generation: [
          {
            id: "gen25",
            modelId: "mod13",
            generationNumber: 1,
            createAt: 2015,
            discontinuationDate: 2017,
          },
          {
            id: "gen26",
            modelId: "mod13",
            generationNumber: 2,
            createAt: 2017,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod14",
        carId: "car03",
        model: "Sonata (LF)",
        generation: [
          {
            id: "gen27",
            modelId: "mod14",
            generationNumber: 1,
            createAt: 2017,
            discontinuationDate: 2019,
          },
          {
            id: "gen28",
            modelId: "mod14",
            generationNumber: 2,
            createAt: 2019,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod15",
        carId: "car03",
        model: "Tucson (TL)",
        generation: [
          {
            id: "gen29",
            modelId: "mod15",
            generationNumber: 1,
            createAt: 2018,
            discontinuationDate: 2019,
          },
          {
            id: "gen30",
            modelId: "mod15",
            generationNumber: 2,
            createAt: 2019,
            discontinuationDate: null,
          },
        ],
      },
    ],
  },
  {
    id: "car04",
    title: "Kia",
    model: [
      {
        id: "mod16",
        carId: "car04",
        model: "Rio (QB)",
        generation: [
          {
            id: "gen31",
            modelId: "mod16",
            generationNumber: 1,
            createAt: 2015,
            discontinuationDate: 2016,
          },
          {
            id: "gen32",
            modelId: "mod16",
            generationNumber: 2,
            createAt: 2016,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod17",
        carId: "car04",
        model: "Sportage (SL)",
        generation: [
          {
            id: "gen33",
            modelId: "mod17",
            generationNumber: 1,
            createAt: 2014,
            discontinuationDate: 2015,
          },
          {
            id: "gen34",
            modelId: "mod17",
            generationNumber: 2,
            createAt: 2015,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod18",
        carId: "car04",
        model: "Sorento (XM)",
        generation: [
          {
            id: "gen35",
            modelId: "mod18",
            generationNumber: 1,
            createAt: 2012,
            discontinuationDate: 2014,
          },
          {
            id: "gen36",
            modelId: "mod18",
            generationNumber: 2,
            createAt: 2014,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod19",
        carId: "car04",
        model: "Picanto (JA)",
        generation: [
          {
            id: "gen37",
            modelId: "mod19",
            generationNumber: 1,
            createAt: 2020,
            discontinuationDate: 2023,
          },
          {
            id: "gen38",
            modelId: "mod19",
            generationNumber: 2,
            createAt: 2023,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod20",
        carId: "car04",
        model: "Ceed (JD)",
        generation: [
          {
            id: "gen39",
            modelId: "mod20",
            generationNumber: 1,
            createAt: 2015,
            discontinuationDate: 2017,
          },
          {
            id: "gen40",
            modelId: "mod20",
            generationNumber: 2,
            createAt: 2017,
            discontinuationDate: null,
          },
        ],
      },
    ],
  },
  {
    id: "car05",
    title: "Mercedes-Benz",
    model: [
      {
        id: "mod21",
        carId: "car05",
        model: "G-Class (W463)",
        generation: [
          {
            id: "gen41",
            modelId: "mod21",
            generationNumber: 1,
            createAt: 2012,
            discontinuationDate: 2015,
          },
          {
            id: "gen42",
            modelId: "mod21",
            generationNumber: 2,
            createAt: 2015,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod22",
        carId: "car05",
        model: "SL-Class (R230)",
        generation: [
          {
            id: "gen43",
            modelId: "mod22",
            generationNumber: 1,
            createAt: 2006,
            discontinuationDate: 2008,
          },
          {
            id: "gen44",
            modelId: "mod22",
            generationNumber: 2,
            createAt: 2008,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod23",
        carId: "car05",
        model: "V-Class (W447)",
        generation: [
          {
            id: "gen45",
            modelId: "mod23",
            generationNumber: 1,
            createAt: 2019,
            discontinuationDate: 2024,
          },
          {
            id: "gen46",
            modelId: "mod23",
            generationNumber: 2,
            createAt: 2024,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod24",
        carId: "car05",
        model: "AMG GT (C190)",
        generation: [
          {
            id: "gen47",
            modelId: "mod24",
            generationNumber: 1,
            createAt: 2017,
            discontinuationDate: 2019,
          },
          {
            id: "gen48",
            modelId: "mod24",
            generationNumber: 2,
            createAt: 2019,
            discontinuationDate: null,
          },
        ],
      },
      {
        id: "mod25",
        carId: "car05",
        model: "Sprinter (906)",
        generation: [
          {
            id: "gen49",
            modelId: "mod25",
            generationNumber: 1,
            createAt: 2013,
            discontinuationDate: 2016,
          },
          {
            id: "gen50",
            modelId: "mod25",
            generationNumber: 2,
            createAt: 2016,
            discontinuationDate: null,
          },
        ],
      },
    ],
  },
];

export {recordingStepsList, listCar, getListModel, getListGeneration, type recordingStepsService, type dataCar, type dataModelCar, type generationCar}