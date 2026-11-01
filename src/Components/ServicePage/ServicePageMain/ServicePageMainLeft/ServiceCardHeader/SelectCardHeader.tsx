import "./selectcardheader.css"

interface SelectCarHeaderProps {
    numCard: number;
    titleCard: string;
}

export default function SelectCarHeader({numCard, titleCard}:SelectCarHeaderProps){
    return(
        <div className="select-card-header">
                <p className="select-card-header-number">{numCard}</p>
                <p className="select-card-header-title">{titleCard}</p>
            </div>
    )
}