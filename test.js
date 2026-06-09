let requireData=[
                                          {id:1,
                                          name: 'sunil',
                                          createdAt:'1234123'
                                          },
                                          {id:2,
                                          name: 'Alfaz',
                                          createdAt:'18393233'
                                          }
                                        ]

                                        
let oldaoo=[
    {
        "id": 2,
        "attributes": {
            "name": "sunil",
            "createdAt": "2026-06-06T07:17:43.752Z",
            "updatedAt": "2026-06-06T07:17:44.834Z",
            "publishedAt": "2026-06-06T07:17:44.830Z"
        }
    },
    {
        "id": 3,
        "attributes": {
            "name": "Alfaz",
            "createdAt": "2026-06-06T07:25:23.732Z",
            "updatedAt": "2026-06-06T07:25:23.732Z",
            "publishedAt": "2026-06-06T07:25:23.726Z"
        }
    }
]
console.log('before->',oldaoo);

let newoldaoo=oldaoo.map((cv,idx,arr)=>{
    return{
        id:cv.id,
        name: cv.attributes.name,
        createdAt:cv.attributes.createdAt
    }

})

console.log('after map function->',newoldaoo);
