export default {
  name: 'producto',
  title: 'Producto',
  type: 'document',
  fields: [
    {
      name: 'nombre',
      title: 'Nombre',
      type: 'string'
    },
    {
      name: 'category',
      title: 'Categoria',
      type: 'string'
    },
    {
      name: 'descripcion',
      title: 'Descripcion',
      type: 'text'
    },
    {
      name: 'contactUrl',
      title: 'Link de WhatsApp',
      type: 'string'
    },
    {
      name: 'imagen',
      title: 'Imagen',
      type: 'image',
      options: { hotspot: true }
    }
  ]
}
