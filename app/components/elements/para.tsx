import { JSX, ReactNode } from "react";

interface PProps {
    children: ReactNode;
    split: string[];
}

export default function P({ children, split }: PProps): JSX.Element {

    function para() {
        if (typeof children === 'string') {
            const value = children;
            const hightlited = []
            let _old: string = "";
            for (let index = 0; index < value.length; index++) {
                if (value[index] !== " ") {
                    _old += value[index];
                } else {
                    if (split.includes(_old)) {
                        hightlited.push(<strong key={index}>{_old}</strong>);
                    } else {
                        hightlited.push(_old);
                    }
                    _old = "";
                    hightlited.push(" ");
                }
            }
            if (_old !== "")
                hightlited.push(_old);
            return <p className="text-xs select-none">{hightlited}</p>;
        }
        return <p className={'text-xs select-none'}></p>;
    }

    return para();
} 
