
export type Monitoramento = { 
    id:number,
    titulu:string,
    descricao?:string,
    status:boolean,
    totalPublicacoes:string,
    criado_em?:string,
    hashtags?:string[],
    analiseSentimento: {
        positivo:number, // porcentagem de sentimentos positivos
        negativo:number, // porcentagem de sentimentos positivos
        neutro:number, // porcentagem de sentimentos positivos
    },
    totalPublicacoesPorMidia: {
        instagram:number,
        youtube:number,
        web:number,
    }
}

