import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import client from '../helpers/client'

  export default function Nav(){

    const [categories, SetCategories] = useState(null)

    useEffect(() => {
      async function fetchAllCategories() {
        const allCategories = await client.fetch("*[_type == 'category']{categoryname, slug}")
        SetCategories(allCategories)
      }

      fetchAllCategories()
    }, [])

    console.log(categories)

    return(
      <nav>
        {categories?.map((c, index) => <Link key={index} to={"/kategori/" + c.slug.current}>{c.categoryname}</Link>)}
      </nav>
    )
  }