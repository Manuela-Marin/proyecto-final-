import {useState, useEffect} from "react";

interface FetchState<T> {
    data: T | null
    loading: boolean
    error: string | null
}

export function useFetchData<T>(fetchFn: () => Promise<T>): FetchState<T> {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let activo = true

        const carga = async () => {
            try {
                setLoading(true)
                const resultado = await fetchFn()
                if (activo) {
                    setData(resultado)
                    setError(null)
                }
            } catch {
                if (activo) {
                    setError('Ocurrio un error al cargar los datos.')
                }
            }finally {
                if (activo) {
                    setLoading(false)
                }
            }

        }
        carga()
        return () => {
            activo = false
        }
    }, [])

    return { data, loading, error}
}