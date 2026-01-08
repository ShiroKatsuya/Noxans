import { prisma } from "../../../lib/prisma"
import CheckoutForm from "../../../components/CheckoutForm"
import { notFound } from "next/navigation"

export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const product = await prisma.product.findUnique({ where: { slug } })

    if (!product) {
        notFound()
    }

    // Map Prisma product to CheckoutForm props
    const productProps = {
        ...product,
        category: product.categoryType, // Map categoryType to category for display
    }

    return <CheckoutForm product={productProps} />
}
