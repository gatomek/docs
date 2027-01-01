import {useEffect, useState} from "react";
import styles from './Gallery.module.css';

interface GalleryProps {
    register: string;
}

const URL_BASE = 'https://dummyjson.com/image/500x300/008080/ffffff?text=';

export function Gallery(props: Readonly<GalleryProps>) {
    const [imgs, setImgs] = useState<string[]>([])
    const [counter, setCounter] = useState<number>(0);
    const [max, setMax] = useState<number>(0);

    useEffect(() => {
        const urls: string[] = [];
        for (var i = 0; i < 3; i++) {
            urls.push(URL_BASE + props.register + "-" + i)
        }
        setImgs(urls);
        setCounter(0);
        setMax(urls.length);
    }, [])

    const url = (counter < max) ? imgs[counter] : undefined;

    console.log(JSON.stringify(imgs, null, 2))
    console.log(url);

    return (
        <>
            <div className={styles.viewer}>{
                url && <img className={styles.img} src={url} alt={"Picture"} ></img>
            }
            </div>
            <div>{
                imgs.map( (i,index) =>
                    <img
                        src={i}
                        className={styles.thumbnail}
                        alt={props.register}
                        onClick={() => setCounter(index)}/>)
            }
            </div>
            <div>
                Lorem ipsum ...
            </div>
        </>
    )
}