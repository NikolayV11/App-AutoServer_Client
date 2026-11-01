import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules"; // 1. Импортируем модуль автоплея

import "swiper/css";
import "./swiperblock.css";

export default function SwiperBlock() {
    return (
        <div className="swiper-slider-content">
            <Swiper
                modules={[Autoplay]} // 2. Регистрируем модуль
                autoplay={{
                    delay: 2000, // Время показа одного слайда (3000 мс = 3 секунды)
                    disableOnInteraction: false, // Автоплей НЕ выключится, если пользователь сам полистает слайд мышкой
                    pauseOnMouseEnter: true // Карусель остановится, если навести мышку на фото, и продолжится, если убрать
                }}
                loop={true} // Бесконечная прокрутка по кругу
                speed={800} // Скорость плавной анимации перехода (в миллисекундах)
            >
                <SwiperSlide>
                    <img src="/slider/slid1.jpg" alt="фото сервиса" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="/slider/slid2.jpg" alt="фото сервиса" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="/slider/slid3.jpg" alt="фото сервиса" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="/slider/slid4.jpg" alt="фото сервиса" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="/slider/slid5.jpg" alt="фото сервиса" />
                </SwiperSlide>
            </Swiper>
        </div>
    );
}
