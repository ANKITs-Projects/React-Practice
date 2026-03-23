import { useEffect, useState } from "react"


export const Pagination = () => {
    const [allData, setData] = useState([])
    const [currentData, setCurrentData] = useState([])
    const [page, setpage] = useState(0)
    const item = 5

    const handleNextPage = ()=>{
        let start = page * item
        let end = start + item
        setpage((pre) => pre + 1)
        const cData = allData.slice(start, end)
        setCurrentData(cData)
    }
    const handlePrevioustPage = ()=>{
        let start = (page-1) * item
        let end = start + item
        setpage((pre) => pre - 1)
        const cData = allData.slice(start, end)
        setCurrentData(cData)
    }

    useEffect(async ()=>{
        async function fetchData(){
            let data = await fetch("https://fakestoreapi.com/products")
            data = await data.json()
            setData(data)
        }
        await fetchData()
    }, [])

    return (
        <>
            <div>
                <ol>
                    {
                        currentData && currentData.map((e)=>{
                            return <li key={e.id}>{e.title}</li>
                        })
                    }
                </ol>
                <button onClick={ handlePrevioustPage} disabled = {page == 0 ? true : false}>-</button> 
                {page} 
                <button onClick={handleNextPage} disabled = {page*item >= allData.length ? true : false}>+</button>
            </div>
        </>
    )

}