
const CURRENCY_FORMATER = new Intl.NumberFormat(undefined, {
    currency:"USD",
    style:"currency"
});
const formatCurrency = (unmber)=>{
    return CURRENCY_FORMATER.format(unmber);
}
export default formatCurrency;