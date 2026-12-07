'use client ';

import { CartItem } from '@/types';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/router';
import { Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';
import { addItemToCart } from '@/lib/actions/card.actions';

interface AddToCartProps {
  item: CartItem;
}

const AddToCart: React.FC<AddToCartProps> = ({ item }) => {
  const router = useRouter();
  const { toast } = useToast();

  const handleAddToCart = async () => {
    const res = await addItemToCart(item);

    if (!res.success) {
      toast({
        variant: 'destructive',
        description: res.message,
      });
      return;
    }

    toast({
      description: `${item.name} added to cart`,
      action: (
        <ToastAction
          className='bg-primary text-white hover:bg-gray-800'
          altText='Go To Cart'
          onClick={() => router.push('/cart')}
        />
      ),
    });
  };

  return (
    <Button type='button' className='w-full'>
      <Plus /> Add to cart
    </Button>
  );
};

export default AddToCart;
