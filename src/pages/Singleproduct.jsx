import { useParams } from "react-router-dom";

export default function Singleproduct() {
  let { ProductNumber } = useParams();
  // console.log(ProductNumber);
  return <div>mohammed {ProductNumber}</div>;
}

// let { ProductNumber } = useParams();
// علشان الو عوزين نعرف رقم ال Singleproduct ال احنا مخطرونو كام 1.2.3

// تناني حاجه ال useParams دي ل بديا ال حجات الازياده جنالاسم المكتوب فوق
