import { describe, expect, test } from '@jest/globals';

// Example of a unit test for validation logic
// In a real app, you would test the API Route handler with mocked Request/Response

function validateOrder(data: { gameId?: string, nominal?: string, payment?: string }) {
    if (!data.gameId) return "Game ID Missing";
    if (!data.nominal) return "Nominal Missing";
    if (!data.payment) return "Payment Method Missing";
    return "OK";
}

describe('Checkout Validation', () => {
    test('should fail if gameId is missing', () => {
        const result = validateOrder({ nominal: '100', payment: 'BCA' });
        expect(result).toBe("Game ID Missing");
    });

    test('should fail if nominal is missing', () => {
        const result = validateOrder({ gameId: '123', payment: 'BCA' });
        expect(result).toBe("Nominal Missing");
    });

    test('should pass if all fields present', () => {
        const result = validateOrder({ gameId: '123', nominal: '100', payment: 'BCA' });
        expect(result).toBe("OK");
    });
});
