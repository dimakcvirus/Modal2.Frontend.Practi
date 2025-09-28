export const debounce=(fn,delay) =>{
    let timeoutId // сюда будем складывать id таймера setTimeout;
    return (...args) => {
        // каждый вызов возвращённой функции делает следующее:
        clearTimeout(timeoutId)
        // если до этого уже был таймер — мы его сбрасываем (значит прошлый вызов "отменяется"
        timeoutId = setTimeout(fn, delay, ...args)
        // запускаем новый таймер: через delay мс выполнится fn с переданными аргументами
    }
}
